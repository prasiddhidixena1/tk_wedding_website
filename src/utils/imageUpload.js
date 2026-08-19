import {
  getSupabase,
  isSupabaseConfigured,
  MEDIA_BUCKET,
} from '../lib/supabase'

export const IMAGE_ACCEPT =
  'image/jpeg,image/jpg,image/png,image/webp,image/gif,image/avif,image/bmp,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.gif,.avif,.bmp,.heic,.heif'

export const VIDEO_ACCEPT = 'video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov'

export const MEDIA_ACCEPT = `${IMAGE_ACCEPT},${VIDEO_ACCEPT}`

const MAX_IMAGE_EDGE = 2000
const JPEG_QUALITY = 0.85
const MAX_VIDEO_BYTES = 50 * 1024 * 1024

function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error || new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Could not load image for processing'))
    img.src = src
  })
}

function dataUrlToBlob(dataUrl) {
  const [header, data] = dataUrl.split(',')
  const mime = header.match(/:(.*?);/)?.[1] || 'image/jpeg'
  const binary = atob(data)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return new Blob([bytes], { type: mime })
}

async function compressImageToBlob(file) {
  if (file.type === 'image/gif') return file

  const dataUrl = await readAsDataURL(file)
  try {
    const img = await loadImage(dataUrl)
    let { width, height } = img
    const max = Math.max(width, height)
    if (max > MAX_IMAGE_EDGE) {
      const scale = MAX_IMAGE_EDGE / max
      width = Math.round(width * scale)
      height = Math.round(height * scale)
    }

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0, width, height)

    const preferPng = file.type === 'image/png' && hasTransparency(ctx, width, height)
    const mime = preferPng ? 'image/png' : 'image/jpeg'
    const out = preferPng
      ? canvas.toDataURL('image/png')
      : canvas.toDataURL('image/jpeg', JPEG_QUALITY)
    return dataUrlToBlob(out)
  } catch {
    return file
  }
}

function hasTransparency(ctx, w, h) {
  try {
    const data = ctx.getImageData(0, 0, Math.min(w, 40), Math.min(h, 40)).data
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 255) return true
    }
  } catch {
    /* empty */
  }
  return false
}

export function isImageFile(file) {
  return (
    file.type.startsWith('image/') ||
    /\.(jpe?g|png|webp|gif|avif|bmp|heic|heif)$/i.test(file.name)
  )
}

export function isVideoFile(file) {
  return file.type.startsWith('video/') || /\.(mp4|webm|mov)$/i.test(file.name)
}

function safeName(name) {
  return String(name || 'file')
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80)
}

function extFor(blob, originalName) {
  const fromName = originalName?.match(/\.([a-z0-9]+)$/i)?.[1]
  if (fromName) return fromName.toLowerCase()
  if (blob.type === 'image/png') return 'png'
  if (blob.type === 'image/webp') return 'webp'
  if (blob.type === 'image/gif') return 'gif'
  if (blob.type.startsWith('video/')) return 'mp4'
  return 'jpg'
}

/**
 * Compress (images) and upload to Supabase Storage. Returns a permanent public URL.
 */
export async function processUpload(file, options = {}) {
  const { allowVideo = false } = options

  if (!isSupabaseConfigured) {
    throw new Error(
      'Supabase is not connected. Photos cannot be saved until you add your Supabase keys (see SUPABASE.md).'
    )
  }

  let blob
  let kind

  if (isImageFile(file)) {
    blob = await compressImageToBlob(file)
    kind = 'image'
  } else if (allowVideo && isVideoFile(file)) {
    if (file.size > MAX_VIDEO_BYTES) {
      throw new Error(
        'Video is larger than 50MB. Host it online and paste the direct video URL instead.'
      )
    }
    blob = file
    kind = 'video'
  } else {
    throw new Error(
      'Unsupported file. Upload JPG, PNG, WebP, GIF, AVIF, BMP, or HEIC photos' +
        (allowVideo ? ', or MP4 / WebM video.' : '.')
    )
  }

  const supabase = getSupabase()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  if (!session) {
    throw new Error('Please log in to the admin panel before uploading.')
  }

  const folder = kind === 'video' ? 'videos' : 'photos'
  const path = `${folder}/${Date.now()}-${safeName(file.name)}.${extFor(blob, file.name)}`

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, blob, {
      cacheControl: '31536000',
      upsert: false,
      contentType: blob.type || file.type || 'application/octet-stream',
    })

  if (uploadError) {
    throw new Error(uploadError.message || 'Upload to Supabase Storage failed')
  }

  const { data: pub } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path)
  if (!pub?.publicUrl) {
    throw new Error('Upload succeeded but no public URL was returned')
  }

  return {
    url: pub.publicUrl,
    kind,
    name: file.name,
    type: blob.type || file.type,
    path,
  }
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

import { useRef, useState } from 'react'
import {
  IMAGE_ACCEPT,
  VIDEO_ACCEPT,
  MEDIA_ACCEPT,
  processUpload,
  formatFileSize,
  isImageFile,
  isVideoFile,
} from '../../utils/imageUpload'

/**
 * Dropzone + file picker for photos (and optional video).
 * Shows preview and optional URL paste field.
 */
export default function MediaUploader({
  label,
  hint,
  value,
  onChange,
  allowVideo = false,
  allowUrl = true,
  aspect,
}) {
  const inputRef = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [dragOver, setDragOver] = useState(false)

  const accept = allowVideo ? MEDIA_ACCEPT : IMAGE_ACCEPT

  async function handleFiles(files) {
    const file = files?.[0]
    if (!file) return
    setError('')
    setBusy(true)
    try {
      const result = await processUpload(file, { allowVideo })
      onChange(result.url)
    } catch (err) {
      setError(err.message || 'Upload failed')
    } finally {
      setBusy(false)
    }
  }

  function onDrop(e) {
    e.preventDefault()
    setDragOver(false)
    handleFiles(e.dataTransfer.files)
  }

  const isVideo =
    typeof value === 'string' &&
    (value.startsWith('data:video') || /\.(mp4|webm|mov)(\?|$)/i.test(value))

  return (
    <div className="admin-field">
      {label && <label className="admin-label">{label}</label>}
      {hint && <p className="admin-hint">{hint}</p>}

      <div
        className={`admin-dropzone ${dragOver ? 'is-drag' : ''} ${busy ? 'is-busy' : ''}`}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => !busy && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />

        {value ? (
          <div className="admin-preview" style={aspect ? { aspectRatio: aspect } : undefined}>
            {isVideo ? (
              <video src={value} muted playsInline controls />
            ) : (
              <img src={value} alt="Preview" />
            )}
            <div className="admin-preview-actions">
              <span>Click or drop to replace</span>
              <button
                type="button"
                className="admin-btn admin-btn-ghost admin-btn-sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onChange('')
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="admin-dropzone-empty">
            <strong>{busy ? 'Uploading…' : 'Upload photo'}</strong>
            <span>
              Drag & drop or click — JPG, PNG, WebP, GIF, AVIF, BMP, HEIC
              {allowVideo ? ', or MP4 / WebM video' : ''}
              . Files upload to Supabase Storage.
            </span>
          </div>
        )}
      </div>

      {allowUrl && (
        <div className="admin-url-row">
          <input
            type="url"
            className="admin-input"
            placeholder="Or paste an image / video URL"
            value={value?.startsWith('data:') ? '' : value || ''}
            onChange={(e) => onChange(e.target.value.trim())}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {error && <p className="admin-error">{error}</p>}
    </div>
  )
}

/** Multi-file image uploader that appends to a list */
export function MultiImageUploader({ onAdd, label = 'Add photos', hint }) {
  const inputRef = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [progress, setProgress] = useState('')

  async function handleFiles(fileList) {
    const files = Array.from(fileList || []).filter(isImageFile)
    if (!files.length) {
      setError('Please choose image files (JPG, PNG, WebP, GIF, etc.)')
      return
    }
    setError('')
    setBusy(true)
    const urls = []
    try {
      for (let i = 0; i < files.length; i++) {
        setProgress(`Uploading ${i + 1} of ${files.length} (${formatFileSize(files[i].size)})…`)
        const result = await processUpload(files[i], { allowVideo: false })
        urls.push(result.url)
      }
      onAdd(urls)
    } catch (err) {
      setError(err.message || 'Upload failed')
    } finally {
      setBusy(false)
      setProgress('')
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div className="admin-field">
      {label && <label className="admin-label">{label}</label>}
      {hint && <p className="admin-hint">{hint}</p>}
      <button
        type="button"
        className="admin-btn admin-btn-secondary"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
      >
        {busy ? progress || 'Uploading…' : 'Choose photos to upload'}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={IMAGE_ACCEPT}
        multiple
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />
      {error && <p className="admin-error">{error}</p>}
    </div>
  )
}

export function VideoUploader({ label, hint, value, onChange }) {
  const inputRef = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleFiles(files) {
    const file = files?.[0]
    if (!file) return
    if (!isVideoFile(file) && !isImageFile(file)) {
      setError('Please choose a video or image file')
      return
    }
    setError('')
    setBusy(true)
    try {
      const result = await processUpload(file, { allowVideo: true })
      onChange(result.url)
    } catch (err) {
      setError(err.message || 'Upload failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-field">
      {label && <label className="admin-label">{label}</label>}
      {hint && <p className="admin-hint">{hint}</p>}
      <div className="admin-url-row" style={{ marginBottom: '0.5rem' }}>
        <input
          type="text"
          className="admin-input"
          placeholder="Paste video URL (mp4) or upload below"
          value={value?.startsWith('data:') ? '(uploaded video file)' : value || ''}
          onChange={(e) => {
            const v = e.target.value
            if (v === '(uploaded video file)') return
            onChange(v.trim())
          }}
          readOnly={value?.startsWith('data:')}
        />
        {value?.startsWith('data:') && (
          <button
            type="button"
            className="admin-btn admin-btn-ghost"
            onClick={() => onChange('')}
          >
            Clear
          </button>
        )}
      </div>
      <button
        type="button"
        className="admin-btn admin-btn-secondary"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
      >
        {busy ? 'Processing video…' : 'Upload video file'}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={VIDEO_ACCEPT}
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />
      {error && <p className="admin-error">{error}</p>}
    </div>
  )
}

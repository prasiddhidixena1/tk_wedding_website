import {
  site,
  heroMedia,
  categories,
  portfolio,
  stories,
  films,
  testimonials,
  press,
  instagramPosts,
  about,
} from './content'
import {
  getSupabase,
  isSupabaseConfigured,
  CONTENT_ROW_ID,
  ADMIN_EMAIL,
  DEFAULT_ADMIN_PASSWORD,
} from '../lib/supabase'

export { isSupabaseConfigured, ADMIN_EMAIL, DEFAULT_ADMIN_PASSWORD }

export function getDefaultContent() {
  return {
    site: structuredClone(site),
    heroMedia: structuredClone(heroMedia),
    categories: structuredClone(categories),
    portfolio: structuredClone(portfolio),
    stories: structuredClone(stories),
    films: structuredClone(films),
    testimonials: structuredClone(testimonials),
    press: structuredClone(press),
    instagramPosts: structuredClone(instagramPosts),
    about: structuredClone(about),
    home: {
      introLabel: 'The studio',
      introTitle: 'Stories told in light & silence',
      introText:
        'Based in {locations}, {name} crafts candid, timeless wedding photography and cinematography. Led by {photographer}, we stay in the background — catching the unscripted smile, the quiet tear, the glance that becomes forever. Not poses. Feeling.',
      storiesLabel: 'Journals',
      storiesTitle: 'Featured stories',
      storiesLead:
        'A few love stories from Kerala backwaters to Bangalore gardens — each with its own light.',
      categoriesLabel: 'Explore',
      categoriesTitle: 'By category',
      testimonialsLabel: 'Love notes',
      testimonialsTitle: 'Words from our couples',
      igLabel: 'Instagram',
      ctaTitle: "Let's tell your story",
      ctaText: 'Kerala · Bangalore · Destination — wherever your day unfolds.',
      ctaButton: 'Start an inquiry',
      ctaImage: '',
    },
    pageCopy: {
      portfolio: {
        label: 'Gallery',
        title: 'Portfolio',
        description:
          'Wedding, pre-wedding, destination and candid frames — curated from celebrations across Kerala, Bangalore and beyond.',
      },
      films: {
        label: 'Cinema',
        title: 'Films & Reels',
        description:
          'Cinematic wedding films and short reels — emotion, light, and the soundtrack of your day.',
      },
      about: {
        label: 'The photographer',
        title: 'About Thrissur Karan',
      },
      contact: {
        label: 'Inquire',
        title: "Let's plan your day",
        description:
          'Share a few details and we will reply on WhatsApp — usually within a day.',
      },
    },
  }
}

function mergeWithDefaults(saved) {
  const defaults = getDefaultContent()
  if (!saved || typeof saved !== 'object' || Object.keys(saved).length === 0) {
    return defaults
  }
  return {
    ...defaults,
    ...saved,
    site: {
      ...defaults.site,
      ...(saved.site || {}),
      meta: {
        ...defaults.site.meta,
        ...(saved.site?.meta || {}),
        home: { ...defaults.site.meta.home, ...(saved.site?.meta?.home || {}) },
        portfolio: {
          ...defaults.site.meta.portfolio,
          ...(saved.site?.meta?.portfolio || {}),
        },
        films: { ...defaults.site.meta.films, ...(saved.site?.meta?.films || {}) },
        about: { ...defaults.site.meta.about, ...(saved.site?.meta?.about || {}) },
        contact: {
          ...defaults.site.meta.contact,
          ...(saved.site?.meta?.contact || {}),
        },
      },
    },
    heroMedia: { ...defaults.heroMedia, ...(saved.heroMedia || {}) },
    about: { ...defaults.about, ...(saved.about || {}) },
    home: { ...defaults.home, ...(saved.home || {}) },
    pageCopy: {
      portfolio: {
        ...defaults.pageCopy.portfolio,
        ...(saved.pageCopy?.portfolio || {}),
      },
      films: { ...defaults.pageCopy.films, ...(saved.pageCopy?.films || {}) },
      about: { ...defaults.pageCopy.about, ...(saved.pageCopy?.about || {}) },
      contact: {
        ...defaults.pageCopy.contact,
        ...(saved.pageCopy?.contact || {}),
      },
    },
    categories: saved.categories || defaults.categories,
    portfolio: saved.portfolio || defaults.portfolio,
    stories: saved.stories || defaults.stories,
    films: saved.films || defaults.films,
    testimonials: saved.testimonials || defaults.testimonials,
    press: saved.press || defaults.press,
    instagramPosts: saved.instagramPosts || defaults.instagramPosts,
  }
}

export async function loadContent() {
  if (!isSupabaseConfigured) {
    console.warn('[TK] Supabase not configured — using default demo content.')
    return getDefaultContent()
  }

  try {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('site_content')
      .select('data')
      .eq('id', CONTENT_ROW_ID)
      .maybeSingle()

    if (error) throw error
    return mergeWithDefaults(data?.data)
  } catch (err) {
    console.error('[TK] Failed to load content from Supabase:', err)
    return getDefaultContent()
  }
}

export async function saveContent(content) {
  if (!isSupabaseConfigured) {
    throw new Error(
      'Supabase is not connected. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, then run supabase/setup.sql.'
    )
  }

  const supabase = getSupabase()
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    throw new Error('Please log in to the admin panel before saving.')
  }

  const { error } = await supabase.from('site_content').upsert(
    {
      id: CONTENT_ROW_ID,
      data: content,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  )

  if (error) {
    throw new Error(error.message || 'Could not save to Supabase')
  }
}

export async function clearSavedContent() {
  if (!isSupabaseConfigured) return
  const defaults = getDefaultContent()
  await saveContent(defaults)
}

/* ─── Auth (email + password) ─── */

export async function loginAdmin(password) {
  if (!isSupabaseConfigured) {
    throw new Error(
      'Supabase is not connected. Follow SUPABASE.md to finish setup.'
    )
  }
  const supabase = getSupabase()
  const { data, error } = await supabase.auth.signInWithPassword({
    email: ADMIN_EMAIL,
    password,
  })
  if (error) {
    const msg = (error.message || '').toLowerCase()
    if (msg.includes('invalid') || msg.includes('credentials')) {
      throw new Error('Wrong password. Please try again.')
    }
    throw new Error(error.message)
  }
  return data
}

export async function logoutAdmin() {
  if (!isSupabaseConfigured) return
  const supabase = getSupabase()
  await supabase.auth.signOut()
}

export async function getAdminSession() {
  if (!isSupabaseConfigured) return null
  const supabase = getSupabase()
  const { data } = await supabase.auth.getSession()
  return data.session
}

export async function getAdminUser() {
  const session = await getAdminSession()
  return session?.user || null
}

export async function changeAdminPassword(newPassword) {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not connected.')
  }
  const supabase = getSupabase()
  const { error } = await supabase.auth.updateUser({ password: newPassword })
  if (error) throw new Error(error.message)
}

/** @deprecated */
export function isAdminLoggedIn() {
  return false
}

export function setAdminLoggedIn() {
  /* session is managed by Supabase Auth */
}

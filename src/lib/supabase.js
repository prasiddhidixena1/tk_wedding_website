import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(url && anonKey)

export const ADMIN_EMAIL =
  import.meta.env.VITE_ADMIN_EMAIL || 'thrissurkaranphotography@gmail.com'

/** Default admin password — must match the user in Supabase Auth */
export const DEFAULT_ADMIN_PASSWORD = 'tkadmin12345'

export const MEDIA_BUCKET = 'media'
export const CONTENT_ROW_ID = 'main'

let client = null

export function getSupabase() {
  if (!isSupabaseConfigured) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.'
    )
  }
  if (!client) {
    client = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey: 'tk-admin-auth',
      },
    })
  }
  return client
}

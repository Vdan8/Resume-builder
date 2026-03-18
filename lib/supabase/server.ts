import { createClient, SupabaseClient } from '@supabase/supabase-js'

let _admin: SupabaseClient | null = null

export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key) return null

  if (!_admin) {
    _admin = createClient(url, key)
  }
  return _admin
}

// Convenience proxy
export const supabaseAdmin = {
  from: (table: string) => {
    const client = getSupabaseAdmin()
    if (!client) {
      return {
        upsert: () => Promise.resolve({ data: null, error: new Error('Supabase not configured') }),
        select: () => Promise.resolve({ data: null, error: new Error('Supabase not configured') }),
      }
    }
    return client.from(table)
  },
}

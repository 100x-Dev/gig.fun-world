import { createClient } from '@supabase/supabase-js'

// Client-side Supabase instance using the public anon key
// Use only for safe, public reads or interactions allowed by RLS policies.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string
)

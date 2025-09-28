import { createServerClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = createServerClient()
    const { error } = await supabase.from('gigs').select('*').limit(1)
    if (error) return Response.json({ ok: false, error: error.message }, { status: 500 })
    return Response.json({ ok: true })
  } catch (e: any) {
    return Response.json({ ok: false, error: e.message }, { status: 500 })
  }
}

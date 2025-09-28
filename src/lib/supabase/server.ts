import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

export function createServerClient() {
  const cookieStore = cookies();
  
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-Client-Info': 'nextjs',
          'X-Supabase-Api-Key': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        },
      },
    }
  );
}

// Helper function to get the current session
export async function getSession() {
  const supabase = createServerClient();
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

// Helper function to get the current user
export async function getUser() {
  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

// Helper function to get the current user with session
export async function getUserWithSession() {
  const supabase = createServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error) {
    console.error('Error getting user:', error);
    return { user: null, session: null };
  }

  if (!user) {
    return { user: null, session: null };
  }

  const { data: { session } } = await supabase.auth.getSession();
  return { user, session };
}

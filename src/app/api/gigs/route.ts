import { createServerClient, getUserWithSession } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const supabase = createServerClient()
    const { data, error } = await supabase
      .from('gigs')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching gigs:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
    return NextResponse.json({ data });
  } catch (e: any) {
    console.error('Error in GET /api/gigs:', e);
    return NextResponse.json(
      { error: e.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  console.log('=== GIGS API ROUTE ===');
  
  try {
    console.log('Creating Supabase client...');
    const supabase = createServerClient();
    
    // Log all cookies for debugging
    console.log('Checking cookies...');
    const cookieStore = cookies();
    const cookieList: string[] = [];
    
    // Get all cookies in a way that works with Next.js 13+
    try {
      // @ts-ignore - cookies() returns an array-like object in Next.js 13+
      for (const [name, value] of Object.entries(cookieStore)) {
        if (name && typeof name === 'string') {
          cookieList.push(name);
        }
      }
    } catch (error) {
      console.error('Error reading cookies:', error);
    }
    
    console.log('Found cookies:', cookieList);
    
    // Get the current user with session
    console.log('Getting user session...');
    let session, user;
    
    try {
      const result = await getUserWithSession();
      session = result.session;
      user = result.user;
      
      console.log('Session data:', {
        hasSession: !!session,
        hasUser: !!user,
        userId: user?.id,
        userEmail: user?.email,
        sessionExpires: session?.expires_at
      });
      
      if (!session || !user) {
        console.error('No valid session or user found');
        return NextResponse.json(
          { 
            error: 'Not authenticated',
            debug: {
              hasSession: !!session,
              hasUser: !!user,
              cookies: cookieList,
              timestamp: new Date().toISOString()
            }
          },
          { 
            status: 401,
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': 'no-store, max-age=0'
            }
          }
        );
      }
    } catch (error) {
      console.error('Error getting session:', error);
      return NextResponse.json(
        { 
          error: 'Authentication error',
          details: error instanceof Error ? error.message : 'Unknown error'
        },
        { status: 500 }
      );
    }

    // Parse the request body
    const body = await request.json();
    const { title, description, fees, category, wallet_address } = body;

    // Validate required fields
    if (!title || !fees) {
      return NextResponse.json(
        { error: 'Title and fees are required' },
        { status: 400 }
      );
    }

    // Get user profile for username
    const { data: profile } = await supabase
      .from('profiles')
      .select('username')
      .eq('id', user.id)
      .single();

    // Insert the new gig
    const { data, error: insertError } = await supabase
      .from('gigs')
      .insert([
        {
          title,
          description: description || null,
          fees: Number(fees),
          category: category || null,
          user_id: user.id,
          username: profile?.username || user.email?.split('@')[0] || 'User',
          wallet_address: wallet_address || user.user_metadata?.wallet_address || null,
        },
      ])
      .select()
      .single();

    if (insertError) {
      console.error('Error creating gig:', insertError);
      return NextResponse.json(
        { error: insertError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ data }, { status: 201 });
  } catch (e: any) {
    console.error('Error in POST /api/gigs:', e);
    return NextResponse.json(
      { error: e.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}

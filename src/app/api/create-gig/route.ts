import { createServerClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const supabase = createServerClient();
    
    // Get the session
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError || !session) {
      console.error('Session error:', sessionError);
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    // Parse the form data
    const formData = await request.formData();
    const title = formData.get('title') as string;
    const description = formData.get('description') as string | null;
    const fees = formData.get('fees');
    const category = formData.get('category') as string | null;
    const username = formData.get('username') as string;
    const wallet_address = formData.get('wallet_address') as string | null;

    // Validate required fields
    if (!title || !fees) {
      return NextResponse.json(
        { error: 'Title and fees are required' },
        { status: 400 }
      );
    }

    // Insert the new gig
    const { data, error } = await supabase
      .from('gigs')
      .insert([
        {
          title,
          description,
          fees: Number(fees),
          category,
          user_id: session.user.id,
          username,
          wallet_address
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Error creating gig:', error);
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ data }, { status: 201 });
  } catch (e: any) {
    console.error('Error in POST /api/create-gig:', e);
    return NextResponse.json(
      { error: e.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}

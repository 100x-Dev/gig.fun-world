import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

// List of public paths that don't require authentication
const publicPaths = [
  '/',
  '/login',
  '/signup',
  '/auth/callback',
  '/api/auth',
  '/_next',
  '/favicon.ico',
];

// List of API routes that don't need session refresh
const publicApiPaths = [
  '/api/gigs', // GET requests are public
  // Add other public API routes here
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip middleware for public paths
  if (publicPaths.some(path => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Skip middleware for public API paths
  if (publicApiPaths.some(apiPath => pathname.startsWith(apiPath) && request.method === 'GET')) {
    return NextResponse.next();
  }

  // Skip middleware for API routes by default
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // Create a response object that we can modify
  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // Initialize Supabase client
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: any) {
          response.cookies.set({
            name,
            value,
            ...options,
          });
        },
        remove(name: string, options: any) {
          response.cookies.set({
            name,
            value: '',
            ...options,
          });
        },
      },
    }
  );

  // For protected routes, check if user is authenticated
  if (pathname.startsWith('/(protected)')) {
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error || !session) {
      // Redirect to login if not authenticated
      const redirectUrl = new URL('/login', request.url);
      redirectUrl.searchParams.set('redirectedFrom', request.nextUrl.pathname);
      return NextResponse.redirect(redirectUrl);
    }
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - api/auth (auth API routes)
     * - public paths
     */
    '/((?!_next/static|_next/image|favicon.ico|api/auth).*)',
  ],
};

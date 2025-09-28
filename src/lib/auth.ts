import { NextAuthOptions } from 'next-auth';
import { SupabaseAdapter } from '@auth/supabase-adapter';
import { createServerClient } from './supabase/server';

export const authOptions: NextAuthOptions = {
  adapter: SupabaseAdapter({
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    secret: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  }),
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/login',  // Custom login page
  },
  callbacks: {
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub || '';
        session.user.username = token.username as string;
        session.user.walletAddress = token.walletAddress as string;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.username = user.username;
        token.walletAddress = user.walletAddress;
      }
      return token;
    },
  },
  providers: [
    // Add your authentication providers here
    // Example:
    // GoogleProvider({
    //   clientId: process.env.GOOGLE_CLIENT_ID!,
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    // }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
};

// This is the function to get the server session
export async function getServerSession() {
  const { auth } = createServerClient();
  const { data: { session } } = await auth.getSession();
  return session;
}

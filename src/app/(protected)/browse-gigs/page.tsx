import { Page } from '@/components/PageLayout';
import { Marble, TopBar } from '@worldcoin/mini-apps-ui-kit-react';
import Link from 'next/link';
import { auth } from '@/auth';
import { GigsBrowser } from '@/components/GigsBrowser';

export default async function BrowseGigsPage() {
  const session = await auth();
  return (
    <div className="min-h-screen bg-gray-50">
      <Page.Header className="p-0 bg-white">
        <TopBar
          title="Browse Gigs"
          endAdornment={
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold capitalize">
                {session?.user.username}
              </p>
              <Marble src={session?.user.profilePictureUrl} className="w-12" />
              <Link
                href="/create-gig"
                className="ml-2 bg-black text-white rounded px-3 py-1 text-sm"
              >
                Create Gig
              </Link>
            </div>
          }
        />
      </Page.Header>

      <Page.Main className="flex flex-col items-center justify-start gap-4 mb-16 w-full">
        <div className="w-full max-w-4xl mt-6">
          <GigsBrowser />
        </div>
      </Page.Main>
    </div>
  );
}

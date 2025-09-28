"use client";

import { useState, useEffect } from "react";

type Gig = {
  id: string;
  title: string;
  description: string | null;
  fees: number | null;
  category: string | null;
  created_at: string | null;
  username: string | null;
};

export function GigsBrowser() {
  const [gigs, setGigs] = useState<Gig[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadGigs() {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/gigs", { 
        cache: "no-store",
        next: { revalidate: 0 } 
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Failed to fetch gigs");
      setGigs(json.data ?? []);
    } catch (e: any) {
      console.error('Error loading gigs:', e);
      setError(e.message || "Failed to load gigs. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  // Load gigs when component mounts
  useEffect(() => {
    loadGigs();
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Discover Gigs</h1>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-lg shadow-sm">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && !gigs && (
        <div className="flex justify-center items-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
        </div>
      )}

      {/* Gig Listings */}
      <div className="space-y-6">
        {Array.isArray(gigs) && gigs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gigs.map((gig) => (
              <div 
                key={gig.id} 
                className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{gig.title}</h3>
                    {gig.fees !== null && (
                      <span className="flex-shrink-0 bg-gray-900 text-white text-sm font-medium px-3 py-1 rounded-full ml-3">
                        ${Number(gig.fees).toFixed(2)}
                      </span>
                    )}
                  </div>
                  
                  {gig.category && (
                    <span className="inline-block bg-gray-50 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full border border-gray-100 mb-3">
                      {gig.category.replace(/^\w/, c => c.toUpperCase())}
                    </span>
                  )}
                  
                  {gig.description && (
                    <p className="text-gray-600 text-sm mt-3 mb-4 line-clamp-3">
                      {gig.description}
                    </p>
                  )}
                  
                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 text-xs font-medium">
                        {gig.username ? gig.username.charAt(0).toUpperCase() : 'U'}
                      </div>
                      {gig.username && (
                        <span className="ml-2 text-sm text-gray-700 font-medium">
                          @{gig.username}
                        </span>
                      )}
                    </div>
                    {gig.created_at && (
                      <span className="text-xs text-gray-400">
                        {new Date(gig.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : !loading && (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-gray-50 mb-4">
              <svg className="h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No gigs found</h3>
            <p className="text-gray-500 mb-6">Be the first to create a gig and start earning!</p>
            <a
              href="/create-gig"
              className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all"
            >
              <svg className="-ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Create a Gig
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

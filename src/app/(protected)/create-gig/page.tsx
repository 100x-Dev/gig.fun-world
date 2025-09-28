'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { CircularIcon } from '@worldcoin/mini-apps-ui-kit-react';
import { supabase } from '@/lib/supabase/client';

type FormData = {
  title: string;
  description: string;
  fees: string;
  category: string;
};

export default function CreateGigPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    fees: '',
    category: 'web' // Default category
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (status !== 'authenticated' || !session?.user) {
      setError('You must be logged in to create a gig');
      return;
    }

    setLoading(true);

    try {
      // Get the wallet address from the session
      // This assumes the wallet address is stored in session.user.id or session.user.walletAddress
      const walletAddress = session.user.walletAddress || session.user.id;
      
      if (!walletAddress) {
        console.error('No wallet address found in session:', session.user);
        throw new Error('Wallet address not found in session');
      }

      // Log the user info for debugging
      console.log('Session user:', {
        walletAddress,
        email: session.user.email,
        name: session.user.name
      });

      // First, get or create the user in your database
      const { data: userData, error: userError } = await supabase
        .from('users') // Make sure you have a users table
        .upsert({
          wallet_address: walletAddress,
          email: session.user.email || null,
          username: session.user.name || session.user.email?.split('@')[0] || 'User',
          last_login: new Date().toISOString()
        }, {
          onConflict: 'wallet_address',
          ignoreDuplicates: false
        })
        .select('id')
        .single();

      if (userError || !userData) {
        console.error('Error getting/creating user:', userError);
        throw new Error('Failed to get or create user');
      }

      // Prepare gig data according to your database schema
      const gigData = {
        title: formData.title,
        description: formData.description || null,
        fees: parseFloat(formData.fees) || 0,
        category: formData.category,
        user_id: userData.id, // This should be the UUID from your users table
        username: session.user.name || session.user.email?.split('@')[0] || 'User',
        wallet_address: walletAddress
      };

      console.log('Creating gig with data:', gigData);

      // Log the data we're trying to insert
      console.log('Attempting to insert gig data:', JSON.stringify(gigData, null, 2));
      
      try {
        console.log('Attempting to insert gig data:', JSON.stringify(gigData, null, 2));
        
        // First, let's check if we can connect to Supabase
        const { data: testData, error: testError } = await supabase
          .from('gigs')
          .select('*')
          .limit(1);
          
        if (testError) {
          console.error('Supabase connection test failed:', testError);
          throw new Error(`Database connection error: ${testError.message}`);
        }
        
        console.log('Supabase connection test successful, proceeding with insert...');
        
        // Now try the insert
        const { data, error: insertError } = await supabase
          .from('gigs')
          .insert([gigData])
          .select()
          .single();

        if (insertError) {
          console.error('Detailed Supabase error:', {
            message: insertError.message,
            code: insertError.code,
            details: insertError.details,
            hint: insertError.hint,
            fullError: JSON.stringify(insertError, Object.getOwnPropertyNames(insertError))
          });
          
          // Try to get more details about the table structure
          const { data: tableInfo } = await supabase
            .from('information_schema.columns')
            .select('column_name, data_type')
            .eq('table_name', 'gigs');
            
          console.log('Gigs table structure:', tableInfo);
          
          throw new Error(insertError.message || 'Failed to create gig');
        }
        
        console.log('Gig created successfully:', data);
      } catch (error) {
        console.error('Error during gig creation:', error);
        throw error;
      }

      // Success - redirect to home
      router.push('/home');
      
    } catch (err) {
      console.error('Error creating gig:', err);
      setError(err instanceof Error ? err.message : 'Failed to create gig');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Create New Gig</h1>
          <p className="text-sm text-gray-500">List your service in minutes</p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {error && (
            <div className="bg-red-50 px-4 py-3 border-b border-red-100">
              <div className="flex items-center">
                <svg className="h-4 w-4 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="text-sm text-red-700 font-medium">{error}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-5">
            <div className="space-y-4">
              {/* Title Field */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                  Gig Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-sm text-gray-900 placeholder-gray-400"
                  placeholder="e.g., Professional Web Development"
                />
              </div>

              {/* Description Field */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-sm text-gray-900 placeholder-gray-400"
                  placeholder="Briefly describe your service..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Price Field */}
                <div>
                  <label htmlFor="fees" className="block text-sm font-medium text-gray-700 mb-1">
                    Price ($) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 text-sm">$</span>
                    </div>
                    <input
                      type="number"
                      id="fees"
                      name="fees"
                      value={formData.fees}
                      onChange={handleChange}
                      required
                      min="0"
                      step="0.01"
                      className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-sm text-gray-900"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                {/* Category Field */}
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <div className="relative">
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full pl-3 pr-8 py-2 text-sm text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent appearance-none bg-white"
                    >
                      <option value="web">Web Development</option>
                      <option value="design">Graphic Design</option>
                      <option value="writing">Content</option>
                      <option value="marketing">Marketing</option>
                      <option value="other">Other</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex justify-center items-center px-4 py-3 border border-transparent text-sm font-semibold rounded-lg text-gray-50 transition-colors ${
                    loading 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black shadow-sm'
                  }`}
                >
                  {loading ? (
                    <>
                      <CircularIcon className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Create Gig
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  if (status !== 'authenticated') {
    router.push('/login');
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Create New Gig</h1>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Professional Web Development"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Describe your gig in detail..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fees" className="block text-sm font-medium mb-1">
              Fees ($) *
            </label>
            <input
              type="number"
              id="fees"
              name="fees"
              required
              min="0"
              step="0.01"
              value={formData.fees}
              onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.00"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium mb-1">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="web">Web Development</option>
              <option value="mobile">Mobile Development</option>
              <option value="design">Design</option>
              <option value="marketing">Marketing</option>
              <option value="writing">Writing</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-gray-50"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Create Gig'}
          </button>
        </div>
      </form>
    </div>
  );
}

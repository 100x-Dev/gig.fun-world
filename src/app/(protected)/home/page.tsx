'use client';

import Link from "next/link";
import { UserInfo } from "@/components/UserInfo";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header with user info */}
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-end">
          <UserInfo />
        </div>
      </header>

      {/* Main content */}
      <main className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-6">
        <motion.div 
          className="w-full max-w-md text-center space-y-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-block"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-2">
              Gig.Fun
            </h1>
            <p className="text-gray-500 text-sm">Find or create amazing gigs</p>
          </motion.div>
          
          <div className="space-y-6 w-full">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full"
            >
              <Link 
                href="/create-gig" 
                className="block w-full px-8 py-5 bg-black text-white rounded-lg text-lg font-medium hover:shadow-lg hover:shadow-gray-200 transition-all duration-300 transform hover:-translate-y-0.5 text-center"
              >
                Create Gig
              </Link>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full"
            >
              <Link 
                href="/browse-gigs" 
                className="block w-full px-8 py-5 bg-white text-gray-900 rounded-lg text-lg font-medium border border-gray-200 hover:shadow-md hover:shadow-gray-100 transition-all duration-300 transform hover:-translate-y-0.5 text-center"
              >
                Browse Gigs
              </Link>
            </motion.div>
          </div>
          
          <motion.div 
            className="mt-8 text-sm text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <p>Join thousands of users finding their next opportunity</p>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}

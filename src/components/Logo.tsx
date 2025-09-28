import React from 'react';

export const Logo = ({ className = '' }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      Gig.Fun
    </span>
    <span className="text-xs text-gray-500 mt-1">Find your next gig</span>
  </div>
);

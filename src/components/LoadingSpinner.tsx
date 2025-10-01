import React from 'react';

export function LoadingSpinner() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-saffron-200 border-t-saffron-600 mb-4"></div>
        <p className="text-saffron-600 dark:text-saffron-400 font-medium">Loading...</p>
      </div>
    </div>
  );
}
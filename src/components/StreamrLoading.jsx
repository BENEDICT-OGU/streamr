import React from 'react';

const StreamrLoading = () => {
  return (
    <div className="min-h-screen bg-gray-900 font-display text-white antialiased flex flex-col items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-6 text-center">
        {/* Animated SVG */}
        <div className="animate-pulse-custom">
          <svg
            className="text-red-500"
            width="128"
            height="128"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M7 4v16l13-8L7 4z"></path>
            <path d="M3 8v8"></path>
          </svg>
        </div>
        
        {/* Title */}
        <h1 className="text-4xl font-semibold tracking-wider text-gray-300">
          Streamr
        </h1>
        
        {/* Loading spinner */}
        <div 
          className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin" 
          role="status"
        >
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    </div>
  );
};

export default StreamrLoading;
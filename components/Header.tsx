
import React from 'react';

const BrainCircuitIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25v1.5m0 16.5v1.5m3.75-16.5l-1.06 1.06M6.31 6.31l-1.06-1.06M17.69 6.31l1.06-1.06M6.31 17.69l-1.06 1.06m12.44-1.06l1.06 1.06M12 12a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
  </svg>
);


export const Header = () => {
  return (
    <header className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg shadow-sm sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <BrainCircuitIcon />
            <span className="text-xl font-bold text-gray-800 dark:text-gray-100">
              Gemini Data Analyst
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

import React from 'react';

export const NotFound = () => {
  return (
    <div className="min-h-screen w-full bg-[#0A192F] font-sans text-gray-300 flex flex-col items-center justify-center p-4 text-center">
      <div className="relative">
        {/* A subtle, glowing background effect for the 404 text */}
        <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-full blur-3xl opacity-20"></div>
        
        <h1 
          className="relative text-8xl md:text-9xl font-black bg-clip-text text-transparent bg-gradient-to-br from-cyan-400 to-teal-500"
          style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.1)' }}
        >
          404
        </h1>
      </div>

      <div className="mt-8">
        <h2 className="text-3xl font-bold text-gray-100">Lost at Sea</h2>
        <p className="text-gray-400 mt-4 max-w-md">
          It seems you've navigated into uncharted waters. The page you are looking for does not exist or has been moved.
        </p>
      </div>

      <a 
        href="/"
        className="mt-12 inline-block px-8 py-3 rounded-lg bg-cyan-500 text-[#0A192F] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-[#0A192F]"
      >
        Return to Shore
      </a>
    </div>
  );
};
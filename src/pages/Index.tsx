import React from 'react';

const Index = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white p-4">
      <div className="max-w-3xl text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          Enterprise Job Ecosystem
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          The high-performance placement engine for candidates, employers, and administrators.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-all">
            Find a Job
          </button>
          <button className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-semibold transition-all">
            Post a Position
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;
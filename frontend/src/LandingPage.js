import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center text-white bg-gray-800"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 text-center p-4">
        <h1 className="text-5xl md:text-7xl font-bold tracking-wider">Heliospark</h1>
        <p className="mt-4 text-lg text-gray-300">Your partner in renewable energy monitoring.</p>
        <Link to="/dashboard">
          <button className="mt-8 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-lg font-semibold transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500">
            Go to Dashboard
          </button>
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
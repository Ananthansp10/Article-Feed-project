'use client';

import { useState } from 'react';

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
  };

  return (
    <section className="text-center px-[5%] pt-20 pb-16 bg-gradient-to-b from-white to-gray-50">
      <h1 className="text-6xl font-bold mb-4 text-gray-900 leading-tight">
        Discover Articles{' '}
        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Tailored For You
        </span>
      </h1>
      <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
        Your personalized reading experience. Explore thousands of curated articles from trusted sources.
      </p>

      <div className="max-w-2xl mx-auto mb-12 relative">
        <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></i>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for articles, topics, or authors..."
          className="w-full py-4 pl-14 pr-36 rounded-3xl border-2 border-gray-200 text-base bg-white shadow-lg focus:outline-none focus:border-indigo-600 focus:shadow-xl focus:shadow-indigo-600/15 transition-all duration-300"
        />
        <button
          onClick={handleSearch}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-amber-500 text-white px-7 py-2.5 rounded-full font-semibold hover:bg-amber-600 hover:scale-105 transition-all duration-300"
        >
          Search
        </button>
      </div>
    </section>
  );
}
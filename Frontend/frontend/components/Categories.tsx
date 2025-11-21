'use client';

import { useState } from 'react';

const categories = [
  { id: 'trending', label: 'Trending', icon: 'fa-fire' },
  { id: 'sports', label: 'Sports', icon: 'fa-football-ball' },
  { id: 'politics', label: 'Politics', icon: 'fa-landmark' },
  { id: 'technology', label: 'Technology', icon: 'fa-microchip' },
  { id: 'space', label: 'Space', icon: 'fa-rocket' },
  { id: 'finance', label: 'Finance', icon: 'fa-chart-line' },
  { id: 'lifestyle', label: 'Lifestyle', icon: 'fa-heart' },
];

export default function Categories() {
  const [activeCategory, setActiveCategory] = useState('trending');

  return (
    <section className="px-[5%] py-1 pb-16 text-center">
      <h3 className="text-sm text-gray-600 mb-6 font-medium uppercase tracking-wider">
        Browse by Category
      </h3>
      <div className="flex flex-wrap gap-4 justify-center max-w-4xl mx-auto">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-7 py-3 rounded-full border-2 font-medium transition-all duration-300 shadow-sm ${
              activeCategory === category.id
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white border-indigo-600'
                : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-600 hover:text-indigo-600 hover:-translate-y-0.5 hover:shadow-md hover:shadow-indigo-600/15'
            }`}
          >
            <i className={`fas ${category.icon} mr-2`}></i>
            {category.label}
          </button>
        ))}
      </div>
    </section>
  );
}

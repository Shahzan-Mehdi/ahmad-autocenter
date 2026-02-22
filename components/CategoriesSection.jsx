'use client';

import React from 'react';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import { categories } from '@/data/products';

export default function CategoriesSection() {
  const categoryIcons = {
    'Engine Parts': '⚙️',
    'Brake System': '🛑',
    'Clutch Plates': '🔧',
    'Chains & Sprockets': '⛓️',
    'Headlights & Indicators': '💡',
    'Tyres & Tubes': '🛞',
    'Batteries': '🔋',
    'Oil & Lubricants': '🛢️',
    'Accessories': '🎨',
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-3">
            Shop by Categories
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse through our extensive range of genuine motorcycle spare parts organized by category
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className="card group cursor-pointer text-center hover:border-primary animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
                {categoryIcons[category] || '📦'}
              </div>
              <h3 className="font-semibold text-dark group-hover:text-primary transition mb-2">
                {category}
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                Quality Parts
              </p>
              <div className="flex items-center justify-center gap-2 text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition">
                View <FaArrowRight className="text-xs" />
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-block bg-primary text-light px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}

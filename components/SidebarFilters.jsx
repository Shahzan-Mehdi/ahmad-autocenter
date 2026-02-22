'use client';

import React from 'react';
import { FaFilter } from 'react-icons/fa';

import { categories as CATEGORIES } from '@/data/products';

// Hardcoded brands if not fetching from DB yet
// Ideally these should come from Firestore metadata or aggregation

const BRANDS = ['Honda', 'Hero', 'Bajaj', 'TVS', 'Royal Enfield', 'Yamaha', 'Suzuki', 'Generic'];

export default function SidebarFilters({
    selectedCategory,
    setSelectedCategory,
    selectedBrand,
    setSelectedBrand,
    priceRange,
    setPriceRange,
    clearFilters
}) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <FaFilter /> Filters
                </h3>
                <button
                    onClick={clearFilters}
                    className="text-sm text-red-500 hover:underline"
                >
                    Clear All
                </button>
            </div>

            {/* Categories */}
            <div className="mb-6">
                <h4 className="font-semibold mb-3">Category</h4>
                <div className="space-y-2">
                    <button
                        onClick={() => setSelectedCategory('')}
                        className={`w-full text-left px-3 py-2 rounded transition text-sm ${selectedCategory === ''
                            ? 'bg-primary text-white'
                            : 'hover:bg-gray-50 text-gray-700'
                            }`}
                    >
                        All Categories
                    </button>
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`w-full text-left px-3 py-2 rounded transition text-sm ${selectedCategory === cat
                                ? 'bg-primary text-white'
                                : 'hover:bg-gray-50 text-gray-700'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Brands */}
            <div className="mb-6">
                <h4 className="font-semibold mb-3">Brand</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                    <button
                        onClick={() => setSelectedBrand('')}
                        className={`w-full text-left px-3 py-2 rounded transition text-sm ${selectedBrand === ''
                            ? 'bg-primary text-white'
                            : 'hover:bg-gray-50 text-gray-700'
                            }`}
                    >
                        All Brands
                    </button>
                    {BRANDS.map((brand) => (
                        <button
                            key={brand}
                            onClick={() => setSelectedBrand(brand)}
                            className={`w-full text-left px-3 py-2 rounded transition text-sm ${selectedBrand === brand
                                ? 'bg-primary text-white'
                                : 'hover:bg-gray-50 text-gray-700'
                                }`}
                        >
                            {brand}
                        </button>
                    ))}
                </div>
            </div>

            {/* Price Range */}
            <div>
                <h4 className="font-semibold mb-3">Max Price: ₹{priceRange}</h4>
                <input
                    type="range"
                    min="0"
                    max="10000"
                    step="100"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>₹0</span>
                    <span>₹10,000+</span>
                </div>
            </div>
        </div>
    );
}

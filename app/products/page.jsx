'use client';

import React, { useState, useEffect, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import { db } from '@/lib/firebase';
import { collection, query, getDocs, orderBy } from 'firebase/firestore';
import { useSearchParams } from 'next/navigation';
import { FaSearch } from 'react-icons/fa';
import BikeSelector from '@/components/BikeSelector';
import useBikeStore from '@/store/bikeStore';
import SidebarFilters from '@/components/SidebarFilters';



export default function ProductsPage() {
  const { selectedBike } = useBikeStore();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || '');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState(10000);
  const [sortBy, setSortBy] = useState('featured');

  // Update selectedCategory when URL param changes
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  // Fetch Products from Firestore once (or real-time)
  // For simplicity, fetching all and filtering client side. 
  // In production with 1000s of items, use server-side filtering.
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Fetch all products
        // Optimization: can use basic filters here like orderBy
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const productsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // Ensure uniqueness just in case
        const uniqueProducts = Array.from(new Map(productsData.map(item => [item.id, item])).values());
        setProducts(uniqueProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // 1. Bike Compatibility Filter
    if (selectedBike.brand && selectedBike.model) {
      const bikeKey = `${selectedBike.brand}_${selectedBike.model}`; // Simple key matching

      // Logic: Include if 'isUniversal' is true OR 'compatibleModels' contains the bikeKey
      // Note: In real app, might need more complex matching (e.g. Year ranges)
      filtered = filtered.filter(p => {
        const isUniversal = p.isUniversal === true;
        const hasModel = p.compatibleModels?.some(m => m.includes(selectedBike.model)); // Loose matching for demo
        const isBrandMatch = p.brand === selectedBike.brand; // or parts made specifically for this brand

        // For this demo, let's say if isUniversal is true, show it.
        // If compatibleModels has data, check it.

        // If user selected a bike, we prioritize showing:
        // 1. Parts Universal
        // 2. Parts specifically for this bike

        // Currently our migration script set everything to isUniversal=true.
        // So everything will show. 
        // We will rely on that for now until Admin updates specific parts.

        if (isUniversal) return true;
        if (p.compatibleModels && p.compatibleModels.length > 0) {
          // Check for match
          if (p.compatibleModels.includes(bikeKey)) return true;
          // Also check broader brand match if desired, but usually strict model match is preferred for "Bike Parts"
          return false;
        }

        return false;
      });
    }

    // 2. Category Filter
    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // 3. Brand Filter (Component Brand, not Bike Brand)
    if (selectedBrand) {
      // Note: 'brand' field in product might mean manufacturer of the part (e.g. Bosch) OR the bike brand (Hero)
      // Depending on data structure. Assuming 'brand' is part manufacturer or bike compatibility brand.
      // Let's assume 'brand' in product is the Manufacturer for now or the Bike Brand it belongs to.
      // If the data uses brand as "Honda", then this filters parts made for Honda.
      filtered = filtered.filter((p) => p.brand === selectedBrand);
    }

    // 4. Price Filter
    filtered = filtered.filter((p) => p.price <= priceRange);

    // 5. Search Filter
    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 6. Sorting
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => b.createdAt - a.createdAt); // timestamp diff
    }

    return filtered;
  }, [products, searchTerm, selectedCategory, selectedBrand, priceRange, sortBy, selectedBike]);

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange(10000);
    setSearchTerm('');
  };

  return (
    <main className="min-h-screen bg-light">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-dark to-gray-800 text-light py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Our Products</h1>
          <p className="text-gray-300">
            Premium motorcycle spare parts for all your needs
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Bike Selector Section */}
        <BikeSelector />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            {/* Search Bar - Moved to sidebar top or keep here */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-dark mb-2">
                Search Products
              </label>
              <div className="relative">
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Sort By */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-dark mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

            <SidebarFilters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedBrand={selectedBrand}
              setSelectedBrand={setSelectedBrand}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              clearFilters={clearFilters}
            />

            {/* Results Count */}
            <div className="mt-6 bg-gray-100 p-4 rounded-lg text-center">
              <p className="text-sm text-gray-600">
                <span className="font-bold text-dark">{filteredProducts.length}</span> products found
              </p>
            </div>
          </div>

          {/* Main Content - Products */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="h-80 bg-gray-200 rounded animate-pulse"></div>
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-2xl font-bold text-dark mb-2">
                  No Products Found
                </h2>
                <p className="text-gray-600">
                  Try adjusting your filters or search.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

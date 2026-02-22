'use client';

import React, { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, getDocs, limit, startAfter, where, deleteDoc, doc } from 'firebase/firestore'; // Added where, deleteDoc, doc
import Link from 'next/link';

export default function AdminProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lastDoc, setLastDoc] = useState(null);
    const [hasMore, setHasMore] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [allProducts, setAllProducts] = useState([]); // Cache for all products
    const [isSearching, setIsSearching] = useState(false);

    // Initial fetch for pagination
    const fetchProducts = async (isNext = false) => {
        setLoading(true);
        try {
            const pageSize = 20;
            let q;

            if (isNext && lastDoc) {
                q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), startAfter(lastDoc), limit(pageSize));
            } else {
                q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(pageSize));
            }

            const snapshot = await getDocs(q);
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

            if (isNext) {
                // Deduplicate when appending
                setProducts(prev => {
                    const existingIds = new Set(prev.map(p => p.id));
                    const newProducts = data.filter(d => !existingIds.has(d.id));
                    return [...prev, ...newProducts];
                });
            } else {
                setProducts(data);
            }
            setLastDoc(snapshot.docs[snapshot.docs.length - 1]);
            setHasMore(snapshot.docs.length === pageSize);

        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };

    // Fetch all products for search (one-time fetch)
    const fetchAllProducts = async () => {
        if (allProducts.length > 0) return allProducts;

        setLoading(true);
        try {
            const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
            const snapshot = await getDocs(q);
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setAllProducts(data);
            return data;
        } catch (error) {
            console.error("Error fetching all products for search:", error);
            return [];
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Debounce Search Logic
    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (searchTerm.trim()) {
                setIsSearching(true);
                setLoading(true); // Show loading while searching

                let sourceData = allProducts;
                if (sourceData.length === 0) {
                    sourceData = await fetchAllProducts();
                }

                const lowerTerm = searchTerm.toLowerCase().trim();
                const filtered = sourceData.filter(p => {
                    const name = p.name ? p.name.toLowerCase() : '';
                    const category = p.category ? p.category.toLowerCase() : '';
                    const description = p.description ? p.description.toLowerCase() : '';

                    return name.includes(lowerTerm) ||
                        category.includes(lowerTerm) ||
                        description.includes(lowerTerm);
                });

                setProducts(filtered);
                setHasMore(false); // Disable pagination in search mode
                setLoading(false);
            } else if (isSearching) {
                // Reset to initial state when search is cleared
                setIsSearching(false);
                setProducts([]);
                setLastDoc(null);
                setHasMore(true);
                fetchProducts(false); // Re-fetch initial page
            }
        }, 500); // 500ms debounce

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this product? This action cannot be undone.")) return;

        try {
            await deleteDoc(doc(db, "products", id));
            // Update both views
            setProducts(products.filter(product => product.id !== id));
            if (allProducts.length > 0) {
                setAllProducts(allProducts.filter(product => product.id !== id));
            }
            alert("Product deleted successfully.");
        } catch (error) {
            console.error("Error deleting product:", error);
            alert("Failed to delete product.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Manage Products</h1>
                    <Link href="/admin/dashboard" className="text-blue-600 hover:underline">
                        &larr; Back to Dashboard
                    </Link>
                </div>

                <div className="flex justify-end mb-6">
                    <Link
                        href="/admin/products/new"
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-bold flex items-center gap-2"
                    >
                        + Add New Product
                    </Link>
                </div>

                <div className="bg-white rounded-lg shadow p-6 mb-6">
                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Search by name, category, or description..."
                            className="flex-1 p-2 border rounded"
                            value={searchTerm}
                            onChange={handleSearchChange}
                        />
                        {/* Search button is optional now due to debounce, but keeping for UX if needed or removing */}
                    </div>
                    {isSearching && (
                        <p className="text-sm text-gray-500 mt-2">
                            {loading ? 'Searching...' : `Found ${products.length} results`}
                        </p>
                    )}
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-200">
                            <tr>
                                <th className="p-4">Name</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Compatibility</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length > 0 ? (
                                products.map((product) => (
                                    <tr key={product.id} className="border-b hover:bg-gray-50">
                                        <td className="p-4 font-medium">
                                            {product.name}
                                        </td>
                                        <td className="p-4 text-sm text-gray-600">{product.category}</td>
                                        <td className="p-4">₹{product.price}</td>
                                        <td className="p-4 text-sm">
                                            {product.isUniversal ? (
                                                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Universal</span>
                                            ) : (
                                                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                                                    {product.compatibleModels?.length || 0} Models
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4 flex gap-4">
                                            <Link
                                                href={`/admin/products/edit/${product.id}`}
                                                className="text-primary font-bold hover:underline"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="text-red-600 font-bold hover:underline"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="p-4 text-center text-gray-500">
                                        {loading ? 'Loading products...' : 'No products found.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {hasMore && !isSearching && (
                        <div className="p-4 text-center">
                            <button
                                onClick={() => fetchProducts(true)}
                                disabled={loading}
                                className="text-blue-600 hover:underline"
                            >
                                {loading ? 'Loading...' : 'Load More'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

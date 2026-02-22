'use client';

import React, { useState, useEffect } from 'react';
import useBikeStore from '@/store/bikeStore';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, limit } from 'firebase/firestore';

export default function BikeSelector() {
    const { selectedBike, setBike, clearBike } = useBikeStore();
    const [metadata, setMetadata] = useState(null);
    const [loading, setLoading] = useState(true);

    // Temporary local state for selection before applying
    const [brand, setBrand] = useState(selectedBike.brand || '');
    const [model, setModel] = useState(selectedBike.model || '');
    const [year, setYear] = useState(selectedBike.year || '');

    useEffect(() => {
        const fetchMetadata = async () => {
            try {
                // Fetch from the 'metadata' collection we created in seed
                const q = query(collection(db, 'metadata'), limit(1));
                const querySnapshot = await getDocs(q);
                if (!querySnapshot.empty) {
                    setMetadata(querySnapshot.docs[0].data());
                }
            } catch (error) {
                console.error("Error fetching bike metadata:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMetadata();
    }, []);

    // Update local state if store changes externally matches
    useEffect(() => {
        setBrand(selectedBike.brand);
        setModel(selectedBike.model);
        setYear(selectedBike.year);
    }, [selectedBike]);

    const handleApply = () => {
        setBike({ brand, model, year });
    };

    const handleClear = () => {
        clearBike();
        setBrand('');
        setModel('');
        setYear('');
    };

    if (loading) return <div className="animate-pulse h-24 bg-gray-200 rounded-lg"></div>;
    if (!metadata) return null;

    const models = brand ? metadata.models[brand] || [] : [];
    // Years can be specific to models in a real DB, but here we use a global list or the one from metadata
    const years = metadata.years || [];

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6 border border-gray-100">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-dark flex items-center gap-2">
                    🏍️ Shop by Bike
                </h3>
                {(selectedBike.brand) && (
                    <button onClick={handleClear} className="text-sm text-red-500 hover:underline">
                        Clear
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Brand */}
                <select
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-primary focus:outline-none"
                    value={brand}
                    onChange={(e) => {
                        setBrand(e.target.value);
                        setModel(''); // Reset model when brand changes
                        setYear('');
                    }}
                >
                    <option value="">Select Brand</option>
                    {metadata.brands.map(b => (
                        <option key={b} value={b}>{b}</option>
                    ))}
                </select>

                {/* Model */}
                <select
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-primary focus:outline-none"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    disabled={!brand}
                >
                    <option value="">Select Model</option>
                    {models.map(m => (
                        <option key={m} value={m}>{m}</option>
                    ))}
                </select>

                {/* Year */}
                <select
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-primary focus:outline-none"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    disabled={!model}
                >
                    <option value="">Select Year</option>
                    {years.map(y => (
                        <option key={y} value={y}>{y}</option>
                    ))}
                </select>

                {/* Action */}
                <button
                    onClick={handleApply}
                    disabled={!brand || !model}
                    className="bg-primary text-white font-bold py-2 px-4 rounded hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                    Find Parts
                </button>
            </div>

            {(selectedBike.brand && selectedBike.model) && (
                <div className="mt-4 p-3 bg-green-50 text-green-800 rounded text-sm flex items-center gap-2">
                    ✅ Showing parts compatible with <strong>{selectedBike.brand} {selectedBike.model} ({selectedBike.year || 'All Years'})</strong>
                </div>
            )}
        </div>
    );
}

'use client';

import React, { useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, writeBatch, doc, getDocs } from 'firebase/firestore';
import { productData } from '@/data/products';

export default function SeedPage() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState('');
    const [progress, setProgress] = useState(0);

    const handleSeed = async () => {
        setLoading(true);
        setStatus('Starting migration...');
        setProgress(0);

        try {
            const batchSize = 400; // Firestore batch limit is 500
            const batches = [];
            let currentBatch = writeBatch(db);
            let operationCount = 0;

            // 1. Fetch Existing Products to Check for Duplicates/Updates
            const snapshot = await getDocs(collection(db, 'products'));
            const existingMap = new Map();
            snapshot.docs.forEach(d => {
                const data = d.data();
                if (data.oldId) {
                    existingMap.set(String(data.oldId), d.id);
                }
            });

            // 2. Migrate/Update Products
            for (let i = 0; i < productData.length; i++) {
                const product = productData[i];
                const cleanProduct = {
                    ...product,
                    // Ensure ID is string if needed, or let Firestore generate ID. 
                    // We'll let Firestore generate ID but keep 'oldId' for reference if needed, 
                    // OR specifically set the doc ID to keep URLs consistent if they used IDs.
                    // For now, let's use Firestore auto-ID but store the numeric ID as a field.
                    oldId: product.id,
                    price: Number(product.price),
                    originalPrice: Number(product.originalPrice),
                    rating: Number(product.rating),
                    reviews: Number(product.reviews),
                    inStock: Boolean(product.inStock),
                    // New Fields for Bike Selector if not present
                    compatibleModels: product.compatibleModels || [],
                    isUniversal: product.isUniversal !== undefined ? product.isUniversal : true,
                    brand: product.brand || 'Generic',
                    createdAt: new Date(),
                };

                // Remove the 'id' field from data to avoid confusion with doc.id
                delete cleanProduct.id;

                const existingDocId = existingMap.get(String(product.id));

                if (existingDocId) {
                    // Update existing product
                    const docRef = doc(db, 'products', existingDocId);
                    // Don't overwrite creating date if possible, but for simple sync we might
                    delete cleanProduct.createdAt; // Keep original creation date
                    currentBatch.update(docRef, cleanProduct);
                } else {
                    // Create new product
                    const docRef = doc(collection(db, 'products'));
                    currentBatch.set(docRef, cleanProduct);
                }

                operationCount++;

                if (operationCount >= batchSize) {
                    batches.push(currentBatch.commit());
                    currentBatch = writeBatch(db);
                    operationCount = 0;
                }

                setProgress(Math.round(((i + 1) / productData.length) * 100));
            }

            if (operationCount > 0) {
                batches.push(currentBatch.commit());
            }

            await Promise.all(batches);

            // 2. Create Metadata for Bike Selector (Sample Data)
            // In a real app, this might be a separate collection 'bikes' or a single metadata doc.
            // Let's create a 'metadata' collection with a 'bikes' document.
            await addDoc(collection(db, 'metadata'), {
                brands: ['Honda', 'Hero', 'Bajaj', 'TVS', 'Royal Enfield', 'Yamaha', 'Suzuki'],
                models: {
                    'Honda': ['Shine', 'Activa 6G', 'CBR 150R', 'Unicorn'],
                    'Hero': ['Splendor Plus', 'Passion Pro', 'Xpulse 200'],
                    'Bajaj': ['Pulsar 150', 'Pulsar 220F', 'Dominar 400', 'Platina'],
                    'TVS': ['Apache RTR 160', 'Jupiter', 'Raider 125'],
                    'Royal Enfield': ['Classic 350', 'Meteor 350', 'Himalayan'],
                    'Yamaha': ['R15 V4', 'MT-15', 'FZS V3'],
                    'Suzuki': ['Gixxer SF', 'Access 125']
                },
                years: ['2024', '2023', '2022', '2021', '2020', '2019', '2018', 'Old Models']
            });

            setStatus('Migration Complete! Products uploaded to Firestore.');
        } catch (error) {
            console.error('Migration failed:', error);
            setStatus(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
            <div className="bg-white p-8 rounded shadow-md max-w-lg w-full text-center">
                <h1 className="text-2xl font-bold mb-4">Data Migration Tool</h1>
                <p className="mb-6 text-gray-600">
                    This will upload {productData.length} products from <code>data/products.js</code> to Firestore.
                </p>

                {status && (
                    <div className={`mb-4 p-3 rounded ${status.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {status}
                    </div>
                )}

                {loading && (
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
                        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                        <p className="text-xs text-gray-500 mt-1">{progress}%</p>
                    </div>
                )}

                <button
                    onClick={handleSeed}
                    disabled={loading || status.includes('Complete')}
                    className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 disabled:opacity-50 transition"
                >
                    {loading ? 'Migrating...' : 'Start Migration'}
                </button>
            </div>
        </div>
    );
}

'use client';

import React, { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, limit, query } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaTrash, FaMagic, FaImage } from 'react-icons/fa';

export default function AddProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [generatingImage, setGeneratingImage] = useState(false);

    // Form State
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');
    const [isUniversal, setIsUniversal] = useState(false);
    const [compatibleModels, setCompatibleModels] = useState([]);

    // Metadata for dropdowns
    const [metadata, setMetadata] = useState(null);
    const [brand, setBrand] = useState('');
    const [model, setModel] = useState('');

    useEffect(() => {
        const fetchMetadata = async () => {
            try {
                const q = query(collection(db, 'metadata'), limit(1));
                const querySnapshot = await getDocs(q);
                if (!querySnapshot.empty) {
                    setMetadata(querySnapshot.docs[0].data());
                }
            } catch (error) {
                console.error("Error fetching metadata:", error);
            }
        };
        fetchMetadata();
    }, []);

    const handleGenerateImage = async () => {
        if (!name) {
            alert('Please enter a product name first.');
            return;
        }

        setGeneratingImage(true);
        try {
            const response = await fetch('/api/generate-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productName: name }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to generate image');
            }

            if (data.imageUrl) {
                setImage(data.imageUrl);
            }
        } catch (error) {
            console.error("Image generation error:", error);
            alert(`Error: ${error.message}`);
        } finally {
            setGeneratingImage(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // If image is empty, try to generate it automatically
            let finalImage = image;
            if (!finalImage && confirm("No image provided. Generate AI image automatically?")) {
                // Trigger generation logic manually here if needed, or just warn.
                // For now, let's just create it with empty image if user cancels, 
                // or generate if they say yes.
                // Actually, let's just blocking call the API if they agreed.
                setGeneratingImage(true);
                try {
                    const response = await fetch('/api/generate-image', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ productName: name }),
                    });
                    const data = await response.json();
                    if (data.imageUrl) finalImage = data.imageUrl;
                } catch (err) {
                    console.error("Auto-generation failed", err);
                }
                setGeneratingImage(false);
            }

            await addDoc(collection(db, 'products'), {
                name,
                category,
                price: Number(price),
                description,
                image: finalImage,
                isUniversal,
                compatibleModels,
                createdAt: new Date(),
                availability: 'In Stock',
                inStock: true,
                rating: 0,
                reviews: 0
            });

            alert('Product created successfully!');
            router.push('/admin/products');
        } catch (error) {
            console.error("Error creating product:", error);
            alert("Failed to create product.");
        } finally {
            setLoading(false);
        }
    };

    const addCompatibility = () => {
        if (!brand || !model) return;
        const bikeKey = `${brand}_${model}`;
        if (!compatibleModels.includes(bikeKey)) {
            setCompatibleModels([...compatibleModels, bikeKey]);
        }
    };

    const removeCompatibility = (key) => {
        setCompatibleModels(compatibleModels.filter(m => m !== key));
    };

    const categories = [
        'Engine Parts', 'Brake System', 'Clutch Plates', 'Chains & Sprockets',
        'Headlights & Indicators', 'Tyres & Tubes', 'Batteries', 'Oil & Lubricants', 'Accessories'
    ];

    const models = (brand && metadata && metadata.models) ? metadata.models[brand] || [] : [];

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Add New Product</h1>
                    <Link href="/admin/products" className="text-gray-500 hover:underline">Cancel</Link>
                </div>

                <form onSubmit={handleSave}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {/* Name */}
                        <div className="col-span-2">
                            <label className="block text-gray-700 font-bold mb-2">Product Name *</label>
                            <input
                                type="text"
                                className="w-full p-2 border rounded"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                placeholder="e.g. Pulsar 150 Front Brake Pad"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Category *</label>
                            <select
                                className="w-full p-2 border rounded"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                required
                            >
                                <option value="">Select Category</option>
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>

                        {/* Price */}
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Price (₹) *</label>
                            <input
                                type="number"
                                className="w-full p-2 border rounded"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required
                            />
                        </div>

                        {/* Description */}
                        <div className="col-span-2">
                            <label className="block text-gray-700 font-bold mb-2">Description</label>
                            <textarea
                                className="w-full p-2 border rounded"
                                rows="3"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            ></textarea>
                        </div>

                        {/* Image Section */}
                        <div className="col-span-2 bg-gray-50 p-4 rounded border">
                            <label className="block text-gray-700 font-bold mb-2">Product Image</label>

                            <div className="flex gap-4 items-start">
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        className="w-full p-2 border rounded mb-2"
                                        value={image}
                                        onChange={(e) => setImage(e.target.value)}
                                        placeholder="Image URL (or generate automatically)"
                                    />
                                    <p className="text-xs text-gray-500">
                                        Leave blank and click "Generate AI Image" or upload elsewhere.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleGenerateImage}
                                    disabled={generatingImage || !name}
                                    className="bg-purple-600 text-white px-4 py-2 rounded shadow hover:bg-purple-700 disabled:opacity-50 flex items-center gap-2 whitespace-nowrap"
                                >
                                    {generatingImage ? (
                                        <>Generating...</>
                                    ) : (
                                        <><FaMagic /> Generate AI Image</>
                                    )}
                                </button>
                            </div>

                            {image && (
                                <div className="mt-4">
                                    <p className="text-sm font-bold mb-2">Preview:</p>
                                    <img src={image} alt="Preview" className="h-48 object-contain bg-white border rounded" />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Compatibility Section */}
                    <div className="border-t pt-6 mb-8">
                        <h2 className="text-xl font-bold mb-4">Bike Compatibility</h2>

                        <div className="mb-4">
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 text-primary"
                                    checked={isUniversal}
                                    onChange={(e) => setIsUniversal(e.target.checked)}
                                />
                                <span className="font-medium">Is Universal? (Fits all bikes)</span>
                            </label>
                        </div>

                        {!isUniversal && metadata && (
                            <div className="bg-gray-50 p-4 rounded-lg border">
                                <div className="flex gap-4 mb-4">
                                    <select
                                        className="flex-1 p-2 border rounded"
                                        value={brand}
                                        onChange={(e) => {
                                            setBrand(e.target.value);
                                            setModel('');
                                        }}
                                    >
                                        <option value="">Select Brand</option>
                                        {metadata.brands.map(b => (
                                            <option key={b} value={b}>{b}</option>
                                        ))}
                                    </select>
                                    <select
                                        className="flex-1 p-2 border rounded"
                                        value={model}
                                        onChange={(e) => setModel(e.target.value)}
                                        disabled={!brand}
                                    >
                                        <option value="">Select Model</option>
                                        {models.map(m => (
                                            <option key={m} value={m}>{m}</option>
                                        ))}
                                    </select>
                                    <button
                                        type="button"
                                        onClick={addCompatibility}
                                        disabled={!brand || !model}
                                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
                                    >
                                        Add
                                    </button>
                                </div>

                                <div className="space-y-2">
                                    {compatibleModels.map((modelKey) => (
                                        <div key={modelKey} className="flex justify-between items-center bg-white p-2 px-4 rounded border shadow-sm">
                                            <span>{modelKey.replace('_', ' ')}</span>
                                            <button
                                                type="button"
                                                onClick={() => removeCompatibility(modelKey)}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-4">
                        <button
                            type="button"
                            onClick={() => router.push('/admin/products')}
                            className="px-6 py-2 border rounded hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading || generatingImage}
                            className="bg-primary text-white font-bold py-2 px-8 rounded hover:bg-red-700 disabled:opacity-50"
                        >
                            {loading ? 'Creating...' : 'Create Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

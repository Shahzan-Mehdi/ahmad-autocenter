'use client';

import React, { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, updateDoc, collection, getDocs, limit, query } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaTrash } from 'react-icons/fa';

export default function EditProductPage() {
    const { id } = useParams();
    const router = useRouter();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Metadata for dropdowns
    const [metadata, setMetadata] = useState(null);
    const [brand, setBrand] = useState('');
    const [model, setModel] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                // 1. Fetch Product
                const docRef = doc(db, 'products', id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setProduct({ id: docSnap.id, ...docSnap.data() });
                } else {
                    alert('Product not found!');
                    router.push('/admin/products');
                }

                // 2. Fetch Metadata
                const q = query(collection(db, 'metadata'), limit(1));
                const querySnapshot = await getDocs(q);
                if (!querySnapshot.empty) {
                    setMetadata(querySnapshot.docs[0].data());
                }

            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchData();
    }, [id, router]);

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const docRef = doc(db, 'products', id);
            await updateDoc(docRef, {
                isUniversal: product.isUniversal,
                compatibleModels: product.compatibleModels || [],
                price: Number(product.price),
                // update other fields if needed
            });
            alert('Product updated successfully!');
        } catch (error) {
            console.error("Error updating product:", error);
            alert("Failed to update product.");
        } finally {
            setSaving(false);
        }
    };

    const addCompatibility = () => {
        if (!brand || !model) return;

        const bikeKey = `${brand}_${model}`;
        const current = product.compatibleModels || [];

        if (!current.includes(bikeKey)) {
            setProduct({
                ...product,
                compatibleModels: [...current, bikeKey]
            });
        }
    };

    const removeCompatibility = (key) => {
        setProduct({
            ...product,
            compatibleModels: product.compatibleModels.filter(m => m !== key)
        });
    };

    if (loading) return <div className="p-8 text-center">Loading...</div>;
    if (!product || !metadata) return <div className="p-8 text-center">Error loading data.</div>;

    const models = brand ? metadata.models[brand] || [] : [];

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Edit Product: {product.name}</h1>
                    <Link href="/admin/products" className="text-gray-500 hover:underline">Cancel</Link>
                </div>

                <form onSubmit={handleSave}>
                    {/* Basic Info (Read Only or minimal edit for now) */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Category</label>
                            <input type="text" className="w-full p-2 border rounded bg-gray-50" value={product.category} disabled />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Price</label>
                            <input
                                type="number"
                                className="w-full p-2 border rounded"
                                value={product.price}
                                onChange={(e) => setProduct({ ...product, price: Number(e.target.value) })}
                            />
                        </div>
                    </div>

                    {/* Compatibility Section */}
                    <div className="border-t pt-6">
                        <h2 className="text-xl font-bold mb-4">Bike Compatibility</h2>

                        <div className="mb-4">
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 text-primary"
                                    checked={product.isUniversal}
                                    onChange={(e) => setProduct({ ...product, isUniversal: e.target.checked })}
                                />
                                <span className="font-medium">Is Universal? (Fits all bikes)</span>
                            </label>
                        </div>

                        {!product.isUniversal && (
                            <div className="bg-gray-50 p-4 rounded-lg border">
                                <h3 className="font-bold mb-2 text-sm text-gray-600">Add Compatible Bike</h3>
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
                                    {(product.compatibleModels || []).map((modelKey) => (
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
                                    {(product.compatibleModels?.length === 0) && (
                                        <p className="text-gray-500 text-sm italic">No specific models assigned. Searching will depend on Universal flag.</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="mt-8 flex justify-end">
                        <button
                            type="submit"
                            disabled={saving}
                            className="bg-primary text-white font-bold py-3 px-8 rounded hover:bg-red-700 disabled:opacity-50"
                        >
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

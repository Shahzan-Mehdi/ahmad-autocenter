'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function MyOrdersPage() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    useEffect(() => {
        const fetchOrders = async () => {
            if (user) {
                try {
                    const q = query(
                        collection(db, 'orders'),
                        where('userId', '==', user.uid),
                        orderBy('createdAt', 'desc')
                    );
                    const querySnapshot = await getDocs(q);
                    const ordersData = querySnapshot.docs.map((doc) => ({
                        id: doc.id,
                        ...doc.data(),
                    }));
                    setOrders(ordersData);
                } catch (error) {
                    console.error('Error fetching orders:', error);
                } finally {
                    setLoading(false);
                }
            }
        };

        if (user) {
            fetchOrders();
        }
    }, [user]);

    if (authLoading || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-light py-12">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-bold text-dark mb-8">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-xl text-gray-600 mb-4">You haven't placed any orders yet.</p>
                        <Link href="/products" className="bg-primary text-light px-6 py-2 rounded hover:bg-red-700 transition">
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="card">
                                <div className="flex flex-col md:flex-row justify-between border-b pb-4 mb-4">
                                    <div>
                                        <p className="font-bold text-lg">Order ID: <span className="text-gray-600 font-normal text-sm">{order.id}</span></p>
                                        <p className="text-sm text-gray-500">
                                            Placed on: {order.createdAt?.toDate().toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="mt-2 md:mt-0 text-right">
                                        <p className="font-bold text-xl text-primary">₹{order.total}</p>
                                        <span className={`inline-block px-3 py-1 text-xs rounded-full mt-1 ${order.status === 'Paid' ? 'bg-green-100 text-green-800' :
                                                order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-gray-100 text-gray-800'
                                            }`}>
                                            {order.status}
                                        </span>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Method: {order.paymentMethod || 'Online'}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {order.items.map((item, index) => (
                                        <div key={index} className="flex gap-4 items-center">
                                            <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden shrink-0">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-semibold">{item.name}</p>
                                                <p className="text-sm text-gray-600">Qty: {item.quantity} x ₹{item.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4 pt-4 border-t text-sm text-gray-600">
                                    <p><span className="font-semibold">Shipping to:</span> {order.customer.address}, {order.customer.city}, {order.customer.zip}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}

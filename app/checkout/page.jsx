'use client';

import React, { useState } from 'react';
import useCartStore from '@/store/cartStore';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { FaArrowLeft, FaMoneyBillWave, FaCreditCard } from 'react-icons/fa';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function CheckoutPage() {
    const cart = useCartStore((state) => state.cart);
    const clearCart = useCartStore((state) => state.clearCart);
    const router = useRouter();
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        city: '',
        zip: '',
    });

    const [paymentMethod, setPaymentMethod] = useState('online'); // 'online' or 'cod'
    const [loading, setLoading] = useState(false);

    const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const tax = Math.round(totalPrice * 0.05);
    const finalTotal = totalPrice + tax;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };


    const loadScript = (src) => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => {
                resolve(true);
            };
            script.onerror = () => {
                resolve(false);
            };
            document.body.appendChild(script);
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                router.push('/products');
                return;
            }

            // Common Order Data
            const baseOrderData = {
                customer: formData,
                items: cart,
                total: finalTotal,
                createdAt: serverTimestamp(),
                userId: user ? user.uid : null, // Link to user if logged in
                userEmail: user ? user.email : null,
            };

            if (paymentMethod === 'cod') {
                // Cash on Delivery Flow
                const orderData = {
                    ...baseOrderData,
                    status: 'Pending',
                    paymentMethod: 'COD',
                    paymentStatus: 'Pending',
                };

                await addDoc(collection(db, 'orders'), orderData);

                clearCart();
                alert('Order placed successfully via Cash on Delivery!');
                // Send WhatsApp Confirmation
                const message = `Creates Order (COD).\nName: ${formData.name}\nTotal: ₹${finalTotal}`;
                window.open(`https://wa.me/919559739678?text=${encodeURIComponent(message)}`, '_blank');

                router.push('/my-orders'); // Redirect to orders page
                return;
            }

            const res = await loadScript('https://checkout.razorpay.com/v1/checkout.js');

            if (!res) {
                alert('Razorpay SDK failed to load. Are you online?');
                setLoading(false);
                return;
            }

            // 1. Create Order
            const orderRes = await fetch('/api/create-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ amount: finalTotal }),
            });

            if (!orderRes.ok) {
                const errorData = await orderRes.json();
                throw new Error(errorData.error || 'Failed to create order');
            }

            const orderData = await orderRes.json();

            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: orderData.amount,
                currency: orderData.currency,
                name: 'Ahmad Autocenter',
                description: 'Genuine Bike Spare Parts',
                image: '/logo.png', // Ensure you have a logo or remove this
                order_id: orderData.id,
                handler: async function (response) {
                    try {
                        const verifyRes = await fetch('/api/verify-payment', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                            }),
                        });

                        const verifyData = await verifyRes.json();

                        if (verifyData.success) {
                            // Payment Verified - Save Order to Firebase
                            const completeOrderData = {
                                ...baseOrderData,
                                status: 'Paid', // Update status
                                paymentMethod: 'Online',
                                paymentId: response.razorpay_payment_id,
                                orderId: response.razorpay_order_id,
                            };

                            await addDoc(collection(db, 'orders'), completeOrderData);
                            clearCart();
                            alert('Payment Successful! Order placed.');
                            // Optional: Redirect to success page or order history
                            router.push('/my-orders'); // Or a success page
                        } else {
                            alert('Payment verification failed.');
                        }

                    } catch (error) {
                        console.error('Verification Error:', error);
                        alert('Payment verification failed. Please contact support.');
                    }
                },
                prefill: {
                    name: formData.name,
                    email: user?.email || 'test@example.com',
                    contact: formData.phone,
                },
                notes: {
                    address: formData.address,
                },
                theme: {
                    color: '#E11D48', // Primary color // Using existing primary color hex if known or hardcode
                },
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();

        } catch (error) {
            console.error('Error placing order: ', error);
            alert('Failed to initiate payment. Please try again.');
        } finally {
            setLoading(false);
        }
    };


    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
                <h1 className="text-2xl font-bold mb-4">Cart is Empty</h1>
                <Link href="/products" className="text-primary hover:underline">Go back to products</Link>
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-light py-12">
            <div className="container mx-auto px-4">
                <div className="mb-6">
                    <Link href="/cart" className="flex items-center gap-2 text-gray-600 hover:text-primary transition">
                        <FaArrowLeft /> Back to Cart
                    </Link>
                </div>

                <h1 className="text-3xl font-bold text-dark mb-8">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Form */}
                    <div className="card">
                        <h2 className="text-xl font-bold mb-6">Shipping Details</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-gray-700 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 mb-2">Address</label>
                                <textarea
                                    name="address"
                                    required
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                                    rows="3"
                                    value={formData.address}
                                    onChange={handleChange}
                                ></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-700 mb-2">City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        required
                                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                                        value={formData.city}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2">ZIP Code</label>
                                    <input
                                        type="text"
                                        name="zip"
                                        required
                                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                                        value={formData.zip}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="mt-6">
                                <h3 className="text-lg font-bold mb-4">Payment Method</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setPaymentMethod('online')}
                                        className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg transition ${paymentMethod === 'online'
                                                ? 'border-primary bg-red-50 text-primary'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <FaCreditCard className="text-2xl mb-2" />
                                        <span className="font-semibold">Online Payment</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPaymentMethod('cod')}
                                        className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg transition ${paymentMethod === 'cod'
                                                ? 'border-primary bg-red-50 text-primary'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <FaMoneyBillWave className="text-2xl mb-2" />
                                        <span className="font-semibold">Cash on Delivery</span>
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary text-light py-3 rounded-lg font-bold text-lg hover:bg-red-700 transition mt-6 disabled:opacity-50"
                            >
                                {loading ? 'Placing Order...' : `Place Order (₹${finalTotal})`}
                            </button>
                        </form>
                    </div>

                    {/* Order Summary Preview */}
                    <div className="card h-fit">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-4 max-h-80 overflow-y-auto">
                            {cart.map((item) => (
                                <div key={item.id} className="flex gap-4 border-b pb-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden relative shrink-0">
                                        {/* Using img tag for simplicity in checkout preview or generic placeholder if needed, 
                          but typically keeping consistent with ProductCard is better. 
                          Since we don't have Image import here yet, let's just list names or add Image import if needed.
                          Actually let's add Image import.
                      */}
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <p className="font-bold">{item.name}</p>
                                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                                        <p className="text-primary font-semibold">₹{item.price * item.quantity}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="border-t pt-4 space-y-2">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>₹{totalPrice}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tax (5%)</span>
                                <span>₹{tax}</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold text-primary mt-2">
                                <span>Total</span>
                                <span>₹{finalTotal}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

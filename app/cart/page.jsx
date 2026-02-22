'use client';

import React from 'react';
import Link from 'next/link';
import useCartStore from '@/store/cartStore';
import Image from 'next/image';
import { FaTrash, FaArrowLeft, FaShoppingCart } from 'react-icons/fa';

export default function CartPage() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const totalItems = cart.reduce((count, item) => count + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-light py-12">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <FaShoppingCart className="text-6xl text-gray-300 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-dark mb-2">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-6">
              Add some products to your cart to get started
            </p>
            <Link
              href="/products"
              className="inline-block bg-primary text-light px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              <FaArrowLeft className="inline mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-light py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <FaArrowLeft />
          <Link href="/products" className="text-primary hover:underline font-semibold">
            Continue Shopping
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-dark mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="card flex gap-4">
                  {/* Product Image */}
                  <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      layout="fill"
                      objectFit="cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="font-bold text-dark mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                    <p className="text-primary font-bold">₹{item.price}</p>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 transition"
                    >
                      −
                    </button>
                    <span className="px-4 font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 transition"
                    >
                      +
                    </button>
                  </div>

                  {/* Total */}
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-bold text-dark">
                      ₹{item.price * item.quantity}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:text-red-700 transition flex items-center gap-1"
                    >
                      <FaTrash className="text-sm" />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-20">
              <h2 className="text-xl font-bold text-dark mb-4">Order Summary</h2>

              <div className="space-y-3 pb-4 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-semibold">₹{Math.round(totalPrice * 0.05)}</span>
                </div>
              </div>

              <div className="flex justify-between mt-4 mb-6">
                <span className="text-lg font-bold text-dark">Total</span>
                <span className="text-lg font-bold text-primary">
                  ₹{Math.round(totalPrice + totalPrice * 0.05)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="w-full block text-center bg-primary text-light px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition mb-3"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/products"
                className="w-full block text-center border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-light transition"
              >
                Continue Shopping
              </Link>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-800">
                <p className="font-semibold mb-2">💡 Quick Tip</p>
                <p>Order via WhatsApp for instant confirmation and fastest delivery!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

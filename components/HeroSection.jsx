'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaArrowRight, FaPlay } from 'react-icons/fa';

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative h-screen md:h-[600px] bg-gradient-to-r from-dark via-gray-800 to-dark overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 h-full flex items-center relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full items-center">
          {/* Left Content */}
          <div className={`transform transition-all duration-1000 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            <div className="inline-block bg-primary bg-opacity-20 text-primary px-4 py-1 rounded-full text-sm font-semibold mb-4 border border-primary border-opacity-30">
              🏆 Trusted Since 1998
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-light mb-4 leading-tight">
              Genuine Bike Spare Parts at
              <span className="text-primary ml-2">Best Prices</span>
            </h1>

            <p className="text-lg text-gray-300 mb-6 max-w-md">
              Premium quality motorcycle components for retail and wholesale. Fast delivery, authentic products, and unbeatable prices guaranteed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="bg-primary text-light px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                Shop Now
                <FaArrowRight className="text-sm" />
              </Link>

              <a
                href="https://wa.me/919559739678"
                className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-light transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <FaPlay className="text-sm" />
                WhatsApp Order
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-10 pt-10 border-t border-gray-700">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">100K+</p>
                <p className="text-gray-400 text-sm">Products</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">10L+</p>
                <p className="text-gray-400 text-sm">Happy Customers</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">48h</p>
                <p className="text-gray-400 text-sm">Fast Delivery</p>
              </div>
            </div>
          </div>

          {/* Right Content - Illustration */}
          <div className={`hidden md:flex justify-center items-center transform transition-all duration-1000 ${isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            <div className="relative w-full h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-red-900 opacity-20 rounded-3xl blur-3xl"></div>
              <div className="relative z-10 h-full flex items-center justify-center">
                <div className="text-9xl animate-bounce">🏍️</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-gray-400 text-sm">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-2 bg-primary rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

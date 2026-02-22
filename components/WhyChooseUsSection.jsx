'use client';

import React from 'react';
import { FaCheckCircle, FaTruck, FaShieldAlt, FaHeadset } from 'react-icons/fa';

export default function WhyChooseUsSection() {
  const features = [
    {
      icon: <FaCheckCircle className="text-3xl text-primary" />,
      title: '100% Genuine Parts',
      description: 'All products are authentic and come with manufacturer warranty',
    },
    {
      icon: <FaTruck className="text-3xl text-primary" />,
      title: 'Fast Delivery',
      description: 'Quick delivery within 24-48 hours across India',
    },
    {
      icon: <FaShieldAlt className="text-3xl text-primary" />,
      title: 'Secure Payment',
      description: 'Multiple payment options with encrypted transactions',
    },
    {
      icon: <FaHeadset className="text-3xl text-primary" />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support via phone and WhatsApp',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-light">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-3">
            Why Choose Ahmad Autocenter?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We are committed to providing the best quality spare parts with exceptional customer service
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card text-center hover:border-primary hover:shadow-custom-lg animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-dark mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-gradient-to-r from-primary to-red-700 rounded-xl p-8 md:p-12 text-light">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">28+ Years</h3>
              <p className="text-red-100">Experience in Industry</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">10k+</h3>
              <p className="text-red-100">Premium Products</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">5 Lakh+</h3>
              <p className="text-red-100">Satisfied Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import { services } from '@/data/products';
import { FaShoppingCart, FaUsers, FaCheckCircle, FaTruck, FaTag } from 'react-icons/fa';

export default function ServicesPage() {
  const allServices = [
    {
      id: 1,
      title: 'Retail Sales',
      icon: <FaShoppingCart className="text-5xl" />,
      description: 'Individual bike owners can purchase high-quality spare parts at competitive retail prices',
      features: [
        'Individual product purchases',
        'Flexible payment options',
        'Quality guarantee',
        'Easy returns',
      ],
    },
    {
      id: 2,
      title: 'Bulk Orders & Wholesale',
      icon: <FaUsers className="text-5xl" />,
      description: 'Special wholesale pricing for mechanics, garages, and retailers',
      features: [
        'Volume discounts',
        'Flexible payment terms',
        'Dedicated account manager',
        'Priority support',
      ],
    },
    {
      id: 3,
      title: 'Genuine Parts Guarantee',
      icon: <FaCheckCircle className="text-5xl" />,
      description: 'Every product is 100% authentic with manufacturer warranty',
      features: [
        'Manufacturer warranty',
        'Quality certification',
        'Authenticity guarantee',
        'Full documentation',
      ],
    },
    {
      id: 4,
      title: 'Fast Delivery',
      icon: <FaTruck className="text-5xl" />,
      description: 'Quick delivery service within 24-48 hours across India',
      features: [
        'Pan-India delivery',
        'Tracking updates',
        'Safe packaging',
        'On-time guarantee',
      ],
    },
    {
      id: 5,
      title: 'Special Discounts',
      icon: <FaTag className="text-5xl" />,
      description: 'Exclusive discounts for mechanics and regular customers',
      features: [
        'Loyalty discounts',
        'Seasonal offers',
        'Bulk discounts',
        'Bundle deals',
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-light">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-dark to-gray-800 text-light py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Our Services</h1>
          <p className="text-gray-300">
            Comprehensive solutions for your motorcycle spare parts needs
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {allServices.map((service) => (
            <div key={service.id} className="card hover:shadow-custom-lg hover:border-primary">
              <div className="text-primary mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-dark mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <div>
                <h4 className="font-semibold text-dark mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <section className="bg-gray-50 -mx-4 px-4 py-16 rounded-xl">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-dark mb-12 text-center">Additional Services</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-xl font-bold text-dark mb-2">WhatsApp Support</h3>
                <p className="text-gray-600">
                  Quick order placement and instant customer support via WhatsApp
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">💬</div>
                <h3 className="text-xl font-bold text-dark mb-2">Technical Advice</h3>
                <p className="text-gray-600">
                  Expert guidance on choosing the right parts for your bike
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-dark mb-2">Customized Orders</h3>
                <p className="text-gray-600">
                  Bulk orders tailored to your specific requirements
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Information */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Pricing & Discounts</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card border-2 border-primary">
              <h3 className="text-xl font-bold text-primary mb-4">Retail</h3>
              <p className="text-gray-600 mb-4">
                Best prices for individual customers
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Standard Pricing
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Free Shipping over ₹2000
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Easy Returns
                </li>
              </ul>
            </div>

            <div className="card border-2 border-primary bg-gradient-to-br from-primary to-red-700 text-light">
              <h3 className="text-xl font-bold mb-4">Wholesale</h3>
              <p className="mb-4">
                Special pricing for bulk orders
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span>✓</span> Up to 25% Discount
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span> Free Delivery Always
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span> Priority Support
                </li>
              </ul>
            </div>

            <div className="card border-2 border-primary">
              <h3 className="text-xl font-bold text-primary mb-4">Corporate</h3>
              <p className="text-gray-600 mb-4">
                Customized solutions for businesses
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Flexible Terms
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Dedicated Manager
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Custom Pricing
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-16 text-center bg-gradient-to-r from-dark to-gray-800 text-light py-12 rounded-xl">
          <h2 className="text-3xl font-bold mb-4">
            Looking for a Specific Service?
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            Contact us today and let's find the perfect solution for your needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block bg-primary text-light px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Contact Us
            </a>
            <a
              href="https://wa.me/919876543210"
              className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-light transition bg-light"
            >
              Chat on WhatsApp
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

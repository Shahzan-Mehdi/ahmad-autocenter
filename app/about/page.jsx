'use client';

import React from 'react';
import Image from 'next/image';
import { FaBriefcase, FaUsers, FaTrophy, FaHeart } from 'react-icons/fa';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-light">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-dark to-gray-800 text-light py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">About Ahmad Autocenter</h1>
          <p className="text-gray-300">
            Your trusted partner in genuine motorcycle spare parts
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Story Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dark mb-4">Our Story</h2>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                Ahmad Autocenter was founded in 1998 with a simple vision: to provide genuine, high-quality motorcycle spare parts at affordable prices to every bike owner and mechanic in India.
              </p>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                What started as a small shop has grown into a trusted name in the industry. Today, we serve millions of customers including individual bike owners, local mechanics, garages, and retailers across India.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our commitment to quality and customer satisfaction remains unchanged. Every product in our catalog is carefully selected from authorized distributors and undergoes strict quality checks before reaching our customers.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/images/logos/ahmad-autocenter-logo.png"
                alt="Ahmad Autocenter Logo"
                width={300}
                height={300}
                className="w-full max-w-sm h-auto object-contain drop-shadow-lg"
                priority
              />
            </div>
          </div>
        </section>

        {/* Our Shop Section */}
        <section className="mb-16 py-8">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Our Physical Store</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-dark mb-4">Visit Us</h3>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                Located at the heart of Domariyaganj, our physical store has been serving the community for 28 years. We welcome walk-in customers for consultation, product inspection, and instant purchase.
              </p>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-dark mb-2">📍 Address</h4>
                  <p className="text-gray-600">
                    5MV2+CJ3 Hallaur<br />
                    Domariyaganj, Uttar Pradesh 272189<br />
                    India
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-dark mb-2">⏰ Hours</h4>
                  <p className="text-gray-600">
                    Monday - Saturday: 9:00 AM - 8:00 PM<br />
                    Sunday: 10:00 AM - 6:00 PM<br />
                    Holidays: By appointment only
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-dark mb-2">📞 Contact</h4>
                  <p className="text-gray-600">
                    Phone: +91 9559739678<br />
                    WhatsApp: +91 9559739678
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/images/shop/ahmed-autoparts-storefront.jpg"
                alt="Ahmed Autoparts Shop Storefront"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                priority
              />
              <div className="p-4 bg-white">
                <p className="text-center text-gray-600 text-sm">
                  Our well-stocked store located in Hallaur, Domariyaganj, UP
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Mission & Vision</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver genuine, affordable, and high-quality motorcycle spare parts to every customer in India. We aim to be the most trusted and accessible source for automotive parts by providing exceptional customer service, fast delivery, and competitive pricing.
              </p>
            </div>
            <div className="card">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become the leading online and offline supplier of genuine motorcycle spare parts in India. We envision a future where quality automotive parts are easily accessible to everyone, contributing to safe and reliable vehicles on the roads.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-dark mb-2">Quality First</h3>
              <p className="text-gray-600 text-sm">
                We ensure every product meets highest quality standards
              </p>
            </div>
            <div className="card text-center">
              <div className="text-5xl mb-4">💯</div>
              <h3 className="text-xl font-bold text-dark mb-2">Authenticity</h3>
              <p className="text-gray-600 text-sm">
                100% genuine parts from authorized manufacturers only
              </p>
            </div>
            <div className="card text-center">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-xl font-bold text-dark mb-2">Fast Service</h3>
              <p className="text-gray-600 text-sm">
                Quick delivery and responsive customer support
              </p>
            </div>
            <div className="card text-center">
              <div className="text-5xl mb-4">💝</div>
              <h3 className="text-xl font-bold text-dark mb-2">Customer Care</h3>
              <p className="text-gray-600 text-sm">
                Your satisfaction is our top priority always
              </p>
            </div>
          </div>
        </section>

        {/* Why Trust Us */}
        <section className="bg-gray-50 -mx-4 px-4 py-16">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-dark mb-12 text-center">Why Trust Ahmad Autocenter?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <FaTrophy className="text-3xl text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-dark mb-2">Industry Experience</h3>
                  <p className="text-gray-600">
                    Over 9 years of experience in the automotive parts industry with proven track record
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <FaBriefcase className="text-3xl text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-dark mb-2">Professional Team</h3>
                  <p className="text-gray-600">
                    Knowledgeable staff dedicated to helping you find the right parts
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <FaUsers className="text-3xl text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-dark mb-2">Customer Trust</h3>
                  <p className="text-gray-600">
                    Over 10,000+ satisfied customers across India trust us with their needs
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <FaHeart className="text-3xl text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-dark mb-2">Genuine Commitment</h3>
                  <p className="text-gray-600">
                    Genuine products guaranteed with manufacturer warranty on all items
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-dark mb-4">
            Ready to Experience Quality?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Browse our extensive collection of genuine motorcycle spare parts today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/products"
              className="inline-block bg-primary text-light px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Shop Now
            </a>
            <a
              href="/contact"
              className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-light transition"
            >
              Get in Touch
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

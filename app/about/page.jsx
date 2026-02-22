'use client';

import React from 'react';
import { FaBriefcase, FaUsers, FaTrophy, FaHeart } from 'react-icons/fa';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-dark to-gray-900 text-light py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Driving Excellence Since <span className="text-primary">1998</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Your most trusted partner for genuine motorcycle spare parts in India. Quality, Authenticity, and Trust - delivered to your doorstep.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-primary text-white py-8 shadow-lg relative z-20 -mt-8 mx-4 md:mx-auto max-w-6xl rounded-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-red-400">
          <div className="p-4">
            <div className="text-4xl font-bold mb-1">28+</div>
            <div className="text-sm opacity-90 uppercase tracking-wide">Years Experience</div>
          </div>
          <div className="p-4">
            <div className="text-4xl font-bold mb-1">5L+</div>
            <div className="text-sm opacity-90 uppercase tracking-wide">Happy Customers</div>
          </div>
          <div className="p-4">
            <div className="text-4xl font-bold mb-1">100%</div>
            <div className="text-sm opacity-90 uppercase tracking-wide">Genuine Parts</div>
          </div>
          <div className="p-4">
            <div className="text-4xl font-bold mb-1">10k+</div>
            <div className="text-sm opacity-90 uppercase tracking-wide">Products Available</div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        {/* Story Section */}
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-red-100 text-primary px-4 py-1 rounded-full text-sm font-semibold mb-2">Our History</div>
              <h2 className="text-4xl font-bold text-dark leading-tight">From a Small Shop to a <br /><span className="text-primary">Market Leader</span></h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Ahmad Autocenter was founded in 1998 with a simple vision: to provide genuine, high-quality motorcycle spare parts at affordable prices to every bike owner and mechanic in India.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                What started as a small shop has grown into a trusted name in the industry. Today, we serve millions of customers including individual bike owners, local mechanics, garages, and retailers across India.
              </p>

              <div className="flex items-center gap-4 pt-4">
                <div className="w-16 h-1 bg-primary rounded"></div>
                <p className="font-bold text-dark italic">"Quality is not an act, it is a habit."</p>
              </div>
            </div>

            {/* Shop Image Card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
              <div className="relative h-64 md:h-80 bg-gray-100">
                <img
                  src="/images/shop-front.jpg"
                  alt="Ahmad Autocenter Shop Front"
                  className="w-full h-full object-contain mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-medium opacity-80">Location</p>
                  <p className="font-bold">Domariyaganj, Uttar Pradesh</p>
                </div>
              </div>
              <div className="p-8 bg-gradient-to-br from-dark to-gray-800 text-white">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-3xl font-bold mb-1">Since 1998</h3>
                    <p className="text-gray-300">Serving excellence for over 2 decades</p>
                  </div>
                  <div className="text-4xl">🏢</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark mb-4">Our Driving Force</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">🎯</div>
              <h3 className="text-2xl font-bold text-dark mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver genuine, affordable, and high-quality motorcycle spare parts to every customer in India. We aim to be the most trusted and accessible source for automotive parts by providing exceptional customer service, fast delivery, and competitive pricing.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">👁️</div>
              <h3 className="text-2xl font-bold text-dark mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become the leading online and offline supplier of genuine motorcycle spare parts in India. We envision a future where quality automotive parts are easily accessible to everyone, contributing to safe and reliable vehicles on the roads.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-dark mb-4">Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide every decision we make at Ahmad Autocenter.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🏆", title: "Quality First", desc: "We ensure every product meets highest quality standards" },
              { icon: "💯", title: "Authenticity", desc: "100% genuine parts from authorized manufacturers only" },
              { icon: "🚀", title: "Fast Service", desc: "Quick delivery and responsive customer support" },
              { icon: "💝", title: "Customer Care", desc: "Your satisfaction is our top priority always" }
            ].map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 text-center border-t-4 border-transparent hover:border-primary">
                <div className="text-5xl mb-6 transform hover:scale-110 transition-transform cursor-default">{value.icon}</div>
                <h3 className="text-xl font-bold text-dark mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-dark rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-primary opacity-20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-500 opacity-20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Experience Quality?</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Browse our extensive collection of genuine motorcycle spare parts today and give your bike the care it deserves.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/products"
                className="inline-block bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-red-600 transition shadow-lg hover:shadow-red-500/30"
              >
                Shop Now
              </a>
              <a
                href="/contact"
                className="inline-block bg-transparent border-2 border-white/20 text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-dark transition"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

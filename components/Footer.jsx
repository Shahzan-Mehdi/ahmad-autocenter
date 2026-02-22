'use client';

import React from 'react';
import Link from 'next/link';
import { FaFacebook, FaInstagram, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { categories } from '@/data/products';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-bold text-primary mb-4">Ahmad Autocenter</h3>
          <p className="text-gray-400 mb-4">
            Your trusted source for genuine motorcycle spare parts in India since 1998.
          </p>
          <div className="flex gap-3">
            <a href="https://facebook.com" className="text-primary hover:text-red-400 transition text-xl">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" className="text-primary hover:text-red-400 transition text-xl">
              <FaInstagram />
            </a>
            <a href="https://wa.me/919876543210" className="text-primary hover:text-red-400 transition text-xl">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="text-gray-400 hover:text-primary transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/products" className="text-gray-400 hover:text-primary transition">
                Products
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-gray-400 hover:text-primary transition">
                Services
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-gray-400 hover:text-primary transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-400 hover:text-primary transition">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="text-gray-600 hover:text-primary transition flex items-center gap-1 text-sm">
                🔒 Admin
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-lg font-bold mb-4">Categories</h4>
          <ul className="space-y-2 text-sm">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/products?category=${encodeURIComponent(category)}`}
                  className="text-gray-400 hover:text-primary transition"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-bold mb-4">Contact Us</h4>
          <div className="space-y-3 text-sm">
            <div className="flex gap-3 items-start">
              <FaPhone className="text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="text-gray-400">+91 9559739678</p>
                <p className="text-gray-500 text-xs">9 AM - 9 PM IST</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <FaEnvelope className="text-primary mt-1 flex-shrink-0" />
              <p className="text-gray-400">info@ahmadautocenter.com</p>
            </div>
            <div className="flex gap-3 items-start">
              <FaMapMarkerAlt className="text-primary mt-1 flex-shrink-0" />
              <p className="text-gray-400">
                Ahmad Autocenter, Hallaur, Domariyaganj, Uttar Pradesh 272189
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center text-sm text-gray-400">
          <p>&copy; {currentYear} Ahmad Autocenter. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary transition">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

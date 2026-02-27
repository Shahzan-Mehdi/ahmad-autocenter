'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import useCartStore from '@/store/cartStore';
import { FaBars, FaTimes, FaPhone, FaShoppingCart, FaUser } from 'react-icons/fa';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const cartCount = useCartStore((state) => state.cart.length);
  const { user, logout } = useAuth();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = async () => {
    try {
      await logout();
      setUserMenuOpen(false);
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="bg-dark text-light shadow-custom-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="hidden md:flex justify-between items-center py-2 text-sm border-b border-gray-700">
          <div className="flex gap-4">
            <a href="tel:+919559739678" className="flex items-center gap-2 hover:text-primary transition">
              <FaPhone className="text-primary" /> +91 9559739678
            </a>
          </div>
          <div className="flex gap-4">
            <a href="https://wa.me/919559739678" className="hover:text-primary transition">
              WhatsApp
            </a>
            <span>|</span>
            <a href="mailto:info@ahmadautocenter.com" className="hover:text-primary transition">
              info@ahmadautocenter.com
            </a>
          </div>
        </div>

        {/* Main Header */}
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-16 h-16 flex items-center justify-center flex-shrink-0">
              <Image
                src="/images/logos/ahmad-autocenter-logo.png"
                alt="Ahmad Autocenter Logo"
                width={64}
                height={64}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-primary">Ahmad Autocenter</h1>
              <p className="text-xs text-gray-400">Bike Spare Parts & Accessories</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-light hover:text-primary transition font-semibold"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            {/* Cart Icon */}
            <Link href="/cart" className="relative group">
              <FaShoppingCart className="text-xl hover:text-primary transition cursor-pointer" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-light text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            <div className="relative">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 hover:text-primary transition focus:outline-none"
                  >
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="User" className="w-8 h-8 rounded-full border border-gray-600" />
                    ) : (
                      <FaUser className="text-xl" />
                    )}
                  </button>

                  {/* Dropdown */}
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white text-dark rounded-md shadow-lg py-1 z-50">
                      <Link
                        href="/my-orders"
                        className="block px-4 py-2 hover:bg-gray-100"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        My Orders
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/login" className="hover:text-primary transition font-semibold">
                  Login
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-2xl"
              onClick={toggleMenu}
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-700 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-light hover:text-primary transition font-semibold py-2 px-2 hover:bg-gray-900 rounded"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="py-2 px-2 text-sm text-gray-400 border-t border-gray-700 mt-2">
              <a href="tel:+919876543210" className="block hover:text-primary mb-2">
                📞 +91 98765 43210
              </a>
              <a href="https://wa.me/919876543210" className="block hover:text-primary">
                💬 WhatsApp Chat
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

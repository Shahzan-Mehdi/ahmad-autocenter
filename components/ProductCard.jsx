'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import useCartStore from '@/store/cartStore';
import { FaShoppingCart, FaStar, FaCheck, FaExclamationCircle } from 'react-icons/fa';

export default function ProductCard({ product }) {
  const [showAddedNotification, setShowAddedNotification] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product);
    setShowAddedNotification(true);
    setTimeout(() => setShowAddedNotification(false), 2000);
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const [imgSrc, setImgSrc] = useState(product.image);

  // Update state when product changes
  React.useEffect(() => {
    setImgSrc(product.image);
  }, [product.image]);

  return (
    <div className="card group h-full flex flex-col">
      {/* Image Container */}
      <div className="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48 sm:h-56">
        <Image
          src={imgSrc || '/images/placeholder.jpg'}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          onError={() => setImgSrc('/images/placeholder.jpg')}
        />
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-primary text-light px-3 py-1 rounded-full text-sm font-bold">
            -{discount}%
          </div>
        )}
        {product.inStock && (
          <div className="absolute top-2 left-2 bg-green-500 text-light px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
            <FaCheck className="w-3 h-3" /> {product.availability}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col">
        <p className="text-xs text-gray-500 uppercase font-semibold mb-1">
          {product.category}
        </p>
        <h3 className="text-sm sm:text-base font-bold text-dark mb-2 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs text-gray-600 mb-3 line-clamp-2">
          {product.shortDesc}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={`text-xs ${i < Math.floor(product.rating) ? '' : 'opacity-30'}`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-primary">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-500 line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className={`w-full py-2 px-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 mt-auto ${product.inStock
            ? 'bg-primary text-light hover:bg-red-700 active:scale-95'
            : 'bg-gray-300 text-gray-600 cursor-not-allowed'
            }`}
          disabled={!product.inStock}
        >
          <FaShoppingCart className="text-sm" />
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>

        {/* Added Notification */}
        {showAddedNotification && (
          <div className="mt-2 bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold text-center flex items-center justify-center gap-1 animate-pulse">
            <FaCheck /> Added to cart!
          </div>
        )}
      </div>
    </div>
  );
}

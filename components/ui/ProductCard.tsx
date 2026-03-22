'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Check } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import StarRating from './StarRating';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = () => {
    if (added) return;
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col h-full"
    >
      {/* Image Area */}
      <div className={`relative h-44 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
        <span className="text-7xl drop-shadow-md select-none">{product.emoji}</span>
        {product.badge && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        {product.isOrganic && (
          <span className="absolute top-3 left-3 bg-[#1a6b3c] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            Organic
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display font-semibold text-gray-900 text-base leading-snug">
            {product.name}
          </h3>
        </div>

        <p className="text-sm text-gray-400 mb-2">{product.weight}</p>

        <StarRating rating={product.rating} reviewCount={product.reviewCount} className="mb-3" />

        {/* Price Row */}
        <div className="flex items-center gap-2 mt-auto mb-4">
          <span className="font-bold text-xl" style={{ color: 'var(--color-brand-green)' }}>
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          {product.discountPercent && (
            <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
              {product.discountPercent}% off
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <motion.button
          onClick={handleAddToCart}
          whileTap={{ scale: 0.97 }}
          className="w-full py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all"
          style={{
            backgroundColor: added ? '#2d9f5c' : '#1a6b3c',
            color: 'white',
          }}
          aria-label={`Add ${product.name} to cart`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" />
              Added!
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

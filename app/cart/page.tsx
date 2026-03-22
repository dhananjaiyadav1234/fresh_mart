'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clearCart = useCartStore((s) => s.clearCart);
  const totalPrice = useCartStore((s) => s.totalPrice);

  const subtotal = totalPrice();
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryFee;

  return (
    <div className="pt-20 min-h-screen" style={{ backgroundColor: 'var(--color-brand-cream)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">
            Your Cart
          </h1>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-sm text-red-500 hover:text-red-700 transition-colors font-medium"
              aria-label="Clear cart"
            >
              Clear all
            </button>
          )}
        </div>

        {items.length === 0 ? (
          /* Empty Cart State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24"
          >
            <div className="text-8xl mb-6">🛒</div>
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-3">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">
              Looks like you haven&apos;t added anything yet. Explore our fresh selection!
            </p>
            <Link href="/shop">
              <button
                className="px-10 py-4 rounded-full font-bold text-white text-lg transition-all hover:scale-105"
                style={{ backgroundColor: '#1a6b3c' }}
              >
                Shop Now
              </button>
            </Link>
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-xs mx-auto text-xs text-gray-400">
              <div>🌱 100% Fresh</div>
              <div>🚚 Fast Delivery</div>
              <div>💯 Best Prices</div>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4 border border-gray-100"
                  >
                    {/* Emoji/Image */}
                    <div
                      className={`w-20 h-20 rounded-xl bg-gradient-to-br ${item.product.gradient} flex items-center justify-center shrink-0`}
                    >
                      <span className="text-3xl">{item.product.emoji}</span>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-semibold text-gray-900 truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-gray-400">{item.product.weight}</p>
                      <p className="font-bold text-[#1a6b3c] mt-1">
                        {formatPrice(item.product.price)}
                      </p>
                    </div>

                    {/* Quantity Stepper */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#1a6b3c] hover:bg-[#e8f5e9] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-semibold text-gray-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-[#1a6b3c] flex items-center justify-center hover:bg-[#2d9f5c] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3 text-white" />
                      </button>
                    </div>

                    {/* Item Total */}
                    <p className="font-bold text-gray-900 w-20 text-right shrink-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>

                    {/* Remove */}
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors shrink-0"
                      aria-label={`Remove ${item.product.name} from cart`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h2 className="font-display font-bold text-xl text-gray-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                    <span className="font-medium text-gray-900">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Delivery fee</span>
                    {deliveryFee === 0 ? (
                      <span className="text-green-600 font-medium">FREE</span>
                    ) : (
                      <span className="font-medium text-gray-900">{formatPrice(deliveryFee)}</span>
                    )}
                  </div>
                  {deliveryFee > 0 && (
                    <p className="text-xs text-green-600 bg-green-50 rounded-lg px-3 py-2">
                      Add {formatPrice(499 - subtotal)} more for free delivery!
                    </p>
                  )}
                  <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-lg text-gray-900">
                    <span>Total</span>
                    <span style={{ color: '#1a6b3c' }}>{formatPrice(total)}</span>
                  </div>
                </div>

                <button
                  className="w-full py-4 rounded-full font-bold text-white text-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                  style={{ backgroundColor: '#1a6b3c' }}
                  aria-label="Proceed to checkout"
                  onClick={() => alert('Checkout flow initiated! Integration pending.')}
                >
                  <ShoppingBag className="w-5 h-5" />
                  Proceed to Checkout
                </button>

                <Link href="/shop">
                  <button className="w-full mt-3 py-3 rounded-full font-semibold text-sm border-2 border-gray-200 hover:border-[#1a6b3c] hover:text-[#1a6b3c] transition-colors">
                    Continue Shopping
                  </button>
                </Link>

                <div className="mt-6 space-y-2 text-xs text-gray-400 text-center">
                  <p>🔒 Secure checkout | 256-bit SSL encryption</p>
                  <p>✅ Easy returns within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

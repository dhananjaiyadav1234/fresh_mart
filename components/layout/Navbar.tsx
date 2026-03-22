'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useScrollHeader } from '@/hooks/useScrollHeader';
import { useCartStore } from '@/store/cartStore';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'Weekly Deals', href: '/deals' },
  { label: 'Departments', href: '/shop' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const isScrolled = useScrollHeader(20);
  const items = useCartStore((s) => s.items);
  const isAnimating = useCartStore((s) => s.isAnimating);
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm h-16'
          : 'bg-[#fdf8f0] h-20'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-0.5">
          <span
            className="font-display text-2xl font-bold italic"
            style={{ color: 'var(--color-brand-green)' }}
          >
            Fresh
          </span>
          <span className="font-display text-2xl font-black" style={{ color: '#1a1a1a' }}>
            Mart
          </span>
          <span
            className="w-2 h-2 rounded-full ml-0.5 mb-1 inline-block"
            style={{ backgroundColor: 'var(--color-brand-yellow)' }}
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-700 hover:text-[#1a6b3c] transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1a6b3c] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <Link href="/cart" className="relative p-2">
            <motion.div
              animate={isAnimating ? { scale: [1, 1.3, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <ShoppingCart
                className="w-6 h-6"
                style={{ color: 'var(--color-brand-green)' }}
              />
            </motion.div>
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  key="badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
                >
                  {totalItems > 99 ? '99+' : totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Order Now CTA */}
          <div className="hidden md:block">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-full px-5 py-2 font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: 'var(--color-brand-yellow)',
                color: '#3b2a1a',
              }}
            >
              Order Now
            </Link>
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger aria-label="Open menu" className="md:hidden p-2">
              <Menu className="w-6 h-6 text-gray-700" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white">
              <div className="flex flex-col gap-6 pt-8">
                <Link href="/" className="flex items-center gap-0.5 mb-4">
                  <span className="font-display text-2xl font-bold italic text-[#1a6b3c]">Fresh</span>
                  <span className="font-display text-2xl font-black text-gray-900">Mart</span>
                  <span className="w-2 h-2 rounded-full ml-0.5 mb-1 inline-block bg-[#f5c842]" />
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-lg font-medium text-gray-700 hover:text-[#1a6b3c] transition-colors py-2 border-b border-gray-100"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-4">
                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center w-full rounded-full py-3 font-semibold transition-all hover:opacity-90 active:scale-95"
                    style={{ backgroundColor: 'var(--color-brand-yellow)', color: '#3b2a1a' }}
                    onClick={() => setMobileOpen(false)}
                  >
                    Order Now
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

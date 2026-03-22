'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { categories } from '@/lib/data';

export default function CategoryGrid() {
  return (
    <section className="py-24" style={{ backgroundColor: 'var(--color-brand-cream)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-3" style={{ backgroundColor: '#e8f5e9', color: '#1a6b3c' }}>
            All Departments
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900">
            Shop by <span className="italic" style={{ color: 'var(--color-brand-green)' }}>Department</span>
          </h2>
          <p className="mt-3 text-gray-500 max-w-lg mx-auto">
            Find everything you need, organized by category for a seamless shopping experience.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -6 }}
            >
              <Link href={`/shop?category=${cat.slug}`}>
                <div className="group bg-white rounded-2xl p-6 text-center cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300 hover:bg-[#1a6b3c] border border-gray-100">
                  <p className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">
                    {cat.emoji}
                  </p>
                  <h3 className="font-semibold text-gray-900 group-hover:text-white transition-colors duration-300 text-sm sm:text-base leading-tight mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-gray-400 group-hover:text-white/70 transition-colors duration-300">
                    {cat.itemCount} items
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

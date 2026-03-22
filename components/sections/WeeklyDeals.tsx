'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { weeklyDeals } from '@/lib/data';
import ProductCard from '@/components/ui/ProductCard';

function getTimeUntilSunday() {
  const now = new Date();
  const sunday = new Date(now);
  sunday.setDate(now.getDate() + (7 - now.getDay()));
  sunday.setHours(23, 59, 59, 0);
  return Math.max(0, Math.floor((sunday.getTime() - now.getTime()) / 1000));
}

function CountdownTimer() {
  const [seconds, setSeconds] = useState(getTimeUntilSunday());

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2">
      <span className="text-white/70 text-sm">Deal ends in:</span>
      <span className="font-display font-bold text-white text-lg">
        {pad(h)}:{pad(m)}:{pad(s)}
      </span>
    </div>
  );
}

export default function WeeklyDeals() {
  return (
    <section className="py-24" style={{ backgroundColor: 'var(--color-brand-green)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-3 bg-white/10 text-white/80">
            🔥 Limited Time
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            This Week&apos;s <span className="italic" style={{ color: 'var(--color-brand-yellow)' }}>Best Deals</span>
          </h2>
          <CountdownTimer />
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {weeklyDeals.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

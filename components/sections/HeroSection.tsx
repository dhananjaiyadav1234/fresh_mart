'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { stats } from '@/lib/data';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function VegetableCrate() {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className="w-full max-w-sm mx-auto"
    >
      <svg
        viewBox="0 0 320 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-2xl"
        aria-label="Fresh vegetable crate illustration"
      >
        {/* Wooden Crate */}
        <rect x="40" y="200" width="240" height="80" rx="8" fill="#8B5E3C" />
        <rect x="50" y="210" width="220" height="60" rx="6" fill="#A0704A" />
        {/* Crate planks */}
        <line x1="120" y1="200" x2="120" y2="280" stroke="#7A4E2D" strokeWidth="3" />
        <line x1="200" y1="200" x2="200" y2="280" stroke="#7A4E2D" strokeWidth="3" />
        {/* Broccoli */}
        <circle cx="80" cy="185" r="25" fill="#2d9f5c" />
        <circle cx="70" cy="175" r="18" fill="#388E3C" />
        <circle cx="90" cy="173" r="16" fill="#43A047" />
        <rect x="72" y="195" width="16" height="20" fill="#5D4037" />
        {/* Tomatoes */}
        <circle cx="155" cy="188" r="28" fill="#e53935" />
        <circle cx="155" cy="188" r="22" fill="#EF5350" />
        <ellipse cx="155" cy="162" rx="6" ry="4" fill="#2E7D32" />
        <circle cx="200" cy="192" r="22" fill="#C62828" />
        <circle cx="200" cy="192" r="17" fill="#e53935" />
        <ellipse cx="200" cy="172" rx="5" ry="3.5" fill="#2E7D32" />
        {/* Carrots */}
        <ellipse cx="240" cy="185" rx="12" ry="20" fill="#FF6D00" />
        <ellipse cx="240" cy="185" rx="9" ry="16" fill="#FF8F00" />
        <path d="M234 168 Q240 155 246 168" fill="#43A047" />
        {/* Lemon */}
        <ellipse cx="115" cy="178" rx="18" ry="14" fill="#F9A825" />
        <ellipse cx="115" cy="178" rx="14" ry="10" fill="#FBC02D" />
        {/* Purple onion */}
        <circle cx="265" cy="195" r="20" fill="#7B1FA2" />
        <circle cx="265" cy="195" r="15" fill="#9C27B0" />
        <path d="M258 178 Q265 168 272 178" fill="#C8E6C9" />
        {/* Green leaves decoration */}
        <path d="M50 205 Q55 190 60 205" fill="#43A047" />
        <path d="M250 205 Q255 188 260 205" fill="#43A047" />
        {/* Highlight on crate */}
        <rect x="55" y="215" width="80" height="4" rx="2" fill="#C17A52" opacity="0.5" />
      </svg>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Main hero content */}
      <div className="relative flex-1 flex">
        {/* Green left half background */}
        <div className="absolute inset-0 flex">
          <div className="w-full lg:w-3/5 h-full" style={{ backgroundColor: 'var(--color-brand-green)' }} />
          <div className="hidden lg:block w-2/5 h-full" style={{ backgroundColor: 'var(--color-brand-cream)' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col lg:flex-row items-center min-h-screen py-32 gap-12">
            {/* Left Content */}
            <motion.div
              className="w-full lg:w-3/5 text-white"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Green badge */}
              <motion.div variants={itemVariants} className="mb-6">
                <span
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                  style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
                >
                  🌿 Fresh Deliveries Every Morning
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={itemVariants}
                className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold leading-tight mb-6"
              >
                Fresh from Farm,
                <br />
                <span className="italic" style={{ color: 'var(--color-brand-yellow)' }}>
                  Straight to Your Table
                </span>
              </motion.h1>

              {/* Subtext */}
              <motion.p
                variants={itemVariants}
                className="text-lg text-white/80 max-w-lg mb-8 leading-relaxed"
              >
                From our partner farms to your kitchen — the freshest fruits, vegetables, dairy, and more, delivered in hours. No preservatives. No shortcuts.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10">
                <Link href="/shop">
                  <button
                    className="px-8 py-4 rounded-full font-semibold text-base transition-all hover:scale-105 active:scale-95"
                    style={{ backgroundColor: 'var(--color-brand-yellow)', color: '#3b2a1a' }}
                  >
                    Shop Now
                  </button>
                </Link>
                <Link href="/deals">
                  <button className="px-8 py-4 rounded-full font-semibold text-base border-2 border-white text-white hover:bg-white hover:text-[#1a6b3c] transition-all">
                    See Weekly Deals
                  </button>
                </Link>
              </motion.div>

              {/* Trust row */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-6 text-sm text-white/80"
              >
                <span className="flex items-center gap-2">
                  <span className="text-yellow-400">⭐</span> 4.9 Rating
                </span>
                <span className="flex items-center gap-2">
                  <span>🚚</span> Free Delivery ₹499+
                </span>
                <span className="flex items-center gap-2">
                  <span>🌱</span> 100% Organic Range
                </span>
              </motion.div>
            </motion.div>

            {/* Right SVG Illustration */}
            <motion.div
              className="w-full lg:w-2/5"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <VegetableCrate />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="relative z-10" style={{ backgroundColor: '#1a1a1a' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <p className="font-display text-2xl sm:text-3xl font-bold" style={{ color: 'var(--color-brand-yellow)' }}>
                  {stat.value}
                </p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

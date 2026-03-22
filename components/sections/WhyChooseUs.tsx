'use client';

import { motion } from 'framer-motion';
import { features } from '@/lib/data';

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-24" style={{ backgroundColor: 'var(--color-brand-cream)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-3" style={{ backgroundColor: '#e8f5e9', color: '#1a6b3c' }}>
            Why FreshMart?
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900">
            Everything You Need,{' '}
            <span className="italic" style={{ color: 'var(--color-brand-green)' }}>Delivered Right</span>
          </h2>
          <p className="mt-3 text-gray-500 max-w-lg mx-auto">
            We&apos;re not just a grocery store — we&apos;re your partner in bringing the farm directly to your table.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-5"
                style={{ backgroundColor: '#e8f5e9' }}
              >
                {feat.icon}
              </div>
              <h3 className="font-display font-bold text-xl text-gray-900 mb-3">{feat.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 rounded-3xl p-10 text-center"
          style={{ backgroundColor: '#e8f5e9', border: '2px solid #2d9f5c' }}
        >
          <h3 className="font-display text-3xl font-bold text-gray-900 mb-3">
            Ready to experience the freshness?
          </h3>
          <p className="text-gray-500 mb-6">
            Join 50,000+ happy customers who trust FreshMart for their weekly groceries.
          </p>
          <a
            href="/shop"
            className="inline-block px-10 py-4 rounded-full font-bold text-white transition-all hover:scale-105"
            style={{ backgroundColor: '#1a6b3c' }}
          >
            Start Shopping
          </a>
        </motion.div>
      </div>
    </section>
  );
}

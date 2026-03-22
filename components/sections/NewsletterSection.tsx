'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-24" style={{ backgroundColor: 'var(--color-brand-green)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Icon */}
          <span className="text-5xl mb-6 inline-block">📬</span>

          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Get <span className="italic" style={{ color: 'var(--color-brand-yellow)' }}>Fresh Deals</span> Every Week
          </h2>
          <p className="text-white/80 mb-2">
            Exclusive discounts, seasonal picks, and new arrivals — straight to your inbox.
          </p>
          <p className="text-sm text-amber-100/70 mb-10">
            Join 12,000+ subscribers. No spam, ever.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-3 bg-white border border-transparent text-[#1a6b3c] rounded-2xl px-8 py-5 text-lg font-semibold shadow-md"
            >
              <span className="text-2xl">🎉</span>
              You&apos;re subscribed! Check your inbox.
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <div className="flex-1">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-14 rounded-full px-6 bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-[#f5c842] focus:ring-[#f5c842]"
                  aria-label="Email address for newsletter"
                />
                {error && (
                  <p className="text-red-400 text-sm mt-2 text-left pl-4">{error}</p>
                )}
              </div>
              <button
                type="submit"
                className="h-14 px-8 rounded-full font-bold text-gray-900 transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
                style={{ backgroundColor: 'var(--color-brand-yellow)' }}
              >
                Subscribe Free
              </button>
            </form>
          )}

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-amber-100/70">
            <span>✅ No spam</span>
            <span>✅ Unsubscribe anytime</span>
            <span>✅ Weekly freshness picks</span>
            <span>✅ Exclusive subscriber discounts</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

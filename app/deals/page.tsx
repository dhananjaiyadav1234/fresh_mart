import type { Metadata } from 'next';
import WeeklyDeals from '@/components/sections/WeeklyDeals';

export const metadata: Metadata = {
  title: 'Weekly Deals — Up to 30% Off',
  description: 'Grab the best deals of the week at FreshMart. Fresh produce, dairy, bakery, and more at unbeatable prices. Limited time — shop now!',
};

export default function DealsPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <div style={{ backgroundColor: 'var(--color-brand-green)' }} className="py-16 text-center">
        <span className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-3 bg-white/10 text-white/80">
          🔥 This Week Only
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
          Weekly <span className="italic" style={{ color: '#f5c842' }}>Best Deals</span>
        </h1>
        <p className="mt-3 text-gray-400 max-w-md mx-auto">
          Hand-picked savings from our freshest stock. These prices won&apos;t last — stock up today!
        </p>
      </div>

      <WeeklyDeals />
    </div>
  );
}

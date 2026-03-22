import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import MarqueeBanner from '@/components/layout/MarqueeBanner';
import CategoryGrid from '@/components/sections/CategoryGrid';
import WeeklyDeals from '@/components/sections/WeeklyDeals';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Testimonials from '@/components/sections/Testimonials';
import NewsletterSection from '@/components/sections/NewsletterSection';

export const metadata: Metadata = {
  title: 'Farm Fresh Groceries Delivered | FreshMart',
  description:
    'Order fresh fruits, vegetables, dairy, meat, bakery items and more from FreshMart. Sourced from 200+ local farms. Free delivery on orders above ₹499.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeBanner />
      <CategoryGrid />
      <WeeklyDeals />
      <WhyChooseUs />
      <Testimonials />
      <NewsletterSection />
    </>
  );
}

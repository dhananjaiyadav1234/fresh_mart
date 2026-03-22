'use client';

import { motion } from 'framer-motion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { testimonials } from '@/lib/data';
import TestimonialCard from '@/components/ui/TestimonialCard';

export default function Testimonials() {
  return (
    <section className="py-24" style={{ backgroundColor: 'var(--color-brand-green)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-3 bg-white/10 text-white/80">
            💚 Customer Love
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
            What Our Customers <span className="italic" style={{ color: 'var(--color-brand-yellow)' }}>Say</span>
          </h2>
          <p className="mt-3 text-white/70 max-w-md mx-auto">
            Over 50,000 families trust FreshMart for their weekly grocery needs.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Carousel
            opts={{ align: 'start', loop: true }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((t) => (
                <CarouselItem key={t.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <TestimonialCard testimonial={t} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-8">
              <CarouselPrevious className="relative inset-auto translate-y-0 bg-white/10 border-white/20 text-white hover:bg-white hover:text-[#1a6b3c]" />
              <CarouselNext className="relative inset-auto translate-y-0 bg-white/10 border-white/20 text-white hover:bg-white hover:text-[#1a6b3c]" />
            </div>
          </Carousel>
        </motion.div>

        {/* Overall rating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-6 py-3 text-white">
            <span className="text-yellow-400 text-xl">⭐⭐⭐⭐⭐</span>
            <span className="font-bold text-xl">4.9</span>
            <span className="text-white/60 text-sm">from 12,400+ reviews</span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}

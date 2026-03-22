import { Testimonial } from '@/lib/types';
import StarRating from './StarRating';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm h-full flex flex-col">
      <StarRating rating={testimonial.rating} className="mb-4" />
      <p className="text-gray-600 text-sm leading-relaxed flex-1 italic mb-6">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
          style={{ backgroundColor: testimonial.avatarColor }}
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">{testimonial.name}</p>
          <p className="text-xs text-gray-400">{testimonial.location}</p>
        </div>
        <span className="ml-auto text-2xl">🌿</span>
      </div>
    </div>
  );
}

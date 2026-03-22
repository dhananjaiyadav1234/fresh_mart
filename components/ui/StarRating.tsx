import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  className?: string;
}

export default function StarRating({ rating, reviewCount, className }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="text-sm">
          {i < fullStars ? '⭐' : hasHalf && i === fullStars ? '✨' : '☆'}
        </span>
      ))}
      {reviewCount !== undefined && (
        <span className="text-xs text-gray-400 ml-1">({reviewCount.toLocaleString()})</span>
      )}
    </div>
  );
}

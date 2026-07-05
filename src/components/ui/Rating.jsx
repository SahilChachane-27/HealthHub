import React from 'react';
import { Star, StarHalf } from 'lucide-react';

export const Rating = ({ rating, count, size = 16, interactive = false, onChange }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.3 && rating % 1 <= 0.8;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  // Render static display
  if (!interactive) {
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`f-${i}`} size={size} className="fill-amber-400 text-amber-400 flex-shrink-0" />);
    }
    if (hasHalf) {
      stars.push(<StarHalf key="h" size={size} className="fill-amber-400 text-amber-400 flex-shrink-0" />);
    }
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`e-${i}`} size={size} className="text-slate-300 dark:text-slate-600 flex-shrink-0" />);
    }

    return (
      <div className="flex items-center gap-1">
        <div className="flex items-center">{stars}</div>
        {count !== undefined && (
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 ml-1">
            ({count} reviews)
          </span>
        )}
      </div>
    );
  }

  // Render interactive rating input for writing reviews
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((num) => (
        <button
          key={num}
          type="button"
          onClick={() => onChange && onChange(num)}
          className="focus:outline-none hover:scale-110 transition-transform cursor-pointer"
        >
          <Star
            size={size}
            className={`transition-colors ${
              num <= rating
                ? 'fill-amber-400 text-amber-400'
                : 'text-slate-300 dark:text-slate-600'
            }`}
          />
        </button>
      ))}
    </div>
  );
};

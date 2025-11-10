'use client';

import { Star } from 'lucide-react';

interface StarRatingProps {
  value?: number;
  size?: number;
  edit?: boolean;
  onChange?: (newRating: number) => void;
}

export default function StarRating({ value = 0, size = 24, edit = false, onChange }: StarRatingProps) {
  const stars = [1, 2, 3, 4, 5];

  const handleClick = (rating: number) => {
    if (edit && onChange) {
      onChange(rating);
    }
  };

  const getStarFill = (starNumber: number) => {
    if (value >= starNumber) {
      return '#16a34a'; // Full star
    } else if (value > starNumber - 1 && value < starNumber) {
      // Partial star
      return `url(#half-${starNumber})`;
    }
    return '#e5e7eb'; // Empty star
  };

  return (
    <div className="flex items-center gap-1">
      <svg width="0" height="0">
        <defs>
          {stars.map((i) => (
            <linearGradient key={i} id={`half-${i}`}>
              <stop offset="50%" stopColor="#16a34a" />
              <stop offset="50%" stopColor="#e5e7eb" />
            </linearGradient>
          ))}
        </defs>
      </svg>
      
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => handleClick(star)}
          disabled={!edit}
          className={`${edit ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
        >
          <Star
            size={size}
            fill={getStarFill(star)}
            stroke={value >= star - 0.5 ? '#16a34a' : '#e5e7eb'}
            strokeWidth={1.5}
          />
        </button>
      ))}
    </div>
  );
}

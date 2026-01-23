'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shadcn/ui/select';
import { Star } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from 'utils';

// Rating options (1 to 5 stars)
const RATING_OPTIONS = [
  { value: '1', label: '1 Star', stars: 1 },
  { value: '2', label: '2 Stars', stars: 2 },
  { value: '3', label: '3 Stars', stars: 3 },
  { value: '4', label: '4 Stars', stars: 4 },
  { value: '5', label: '5 Stars', stars: 5 },
];

type SelectRatingProps = {
  value?: string;
  onValueChange?: (value: string | undefined) => void;
  className?: string;
};

export default function SelectRating({
  value,
  onValueChange,
  className,
}: SelectRatingProps) {
  // Handle toggle functionality - deselect if same value is selected
  const handlePointerDown = (optionValue: string, e: React.PointerEvent) => {
    if (value === optionValue) {
      e.preventDefault();
      onValueChange?.(undefined);
    }
  };
  const t = useTranslations('Landing');
  

  return (
    <Select
      key={value ? `selected-${value}` : 'unselected'}
      value={value ?? undefined}
      onValueChange={onValueChange}
    >
      <SelectTrigger className={cn('bg-transparent', className)}>
        <SelectValue placeholder={t('rating')} />
      </SelectTrigger>
      <SelectContent>
        {RATING_OPTIONS.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            onPointerDown={(e) => handlePointerDown(option.value, e)}
          >
            <div className="flex items-center">
              {Array.from({ length: option.stars }).map((_, index) => (
                <Star
                  key={index}
                  className="fill-secondary text-secondary h-4 w-4"
                />
              ))}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

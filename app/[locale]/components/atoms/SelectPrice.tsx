'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shadcn/ui/select';
import { useTranslations } from 'next-intl';
import { cn } from 'utils';

type SelectPriceProps = {
  value?: string;
  onValueChange?: (value: string | undefined) => void;
  className?: string;
};

export default function SelectPrice({
  value,
  onValueChange,
  className,
}: SelectPriceProps) {
  const t = useTranslations('Landing');

  const PRICE_RANGES = [
    { value: 'under-20', label: `${t('priceUnder')} $20` },
    { value: '20-50', label: '$20 - $50' },
    { value: 'over-50', label: `${t('priceOver')} $50` },
  ];

  // Handle toggle functionality - deselect if same value is selected
  const handlePointerDown = (optionValue: string, e: React.PointerEvent) => {
    if (value === optionValue) {
      e.preventDefault();
      onValueChange?.(undefined);
    }
  };

  return (
    <Select
      key={value ? `selected-${value}` : 'unselected'}
      value={value ?? undefined}
      onValueChange={onValueChange}
    >
      <SelectTrigger className={cn('bg-transparent', className)}>
        <SelectValue placeholder={t('price')} />
      </SelectTrigger>
      <SelectContent>
        {PRICE_RANGES.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            onPointerDown={(e) => handlePointerDown(option.value, e)}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

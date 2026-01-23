'use client';

import { Star, ShoppingCart, Users } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@shadcn/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@shadcn/ui/card';
import { useTranslations } from 'next-intl';

export type GameCardProps = {
  id: string;
  title: string;
  price: number;
  rating: number;
  players: string;
  image: string;
  reviews?: number;
};

export default function GameCard({
  title,
  price,
  rating,
  players,
  image,
  reviews = 0,
}: GameCardProps) {
  const handleQuickView = () => {
    console.log('Quick view:', title);
  };
  const t = useTranslations('Landing');

  return (
    <Card className="group border-primary/20 relative overflow-hidden p-0 transition-transform hover:-translate-y-2">
      <div className="relative aspect-[1/1] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="from-background absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />
      </div>

      <CardHeader className="px-4">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-title line-clamp-2 text-lg transition-colors sm:text-xl">
            {title}
          </CardTitle>
          <span className="text-primary text-lg font-bold sm:text-xl">
            ${price.toFixed(2)}
          </span>
        </div>
      </CardHeader>

      <CardContent className="px-4">
        <div className="flex items-center justify-center gap-6 text-[10px]">
          <div className="text-secondary flex items-center gap-1">
            <Star className="size-3 fill-current" />
            <span className="text-foreground text-sm font-bold">{rating}</span>
          </div>
          {reviews > 0 && (
            <span className="text-foreground/60 text-sm">{reviews}</span>
          )}
          <div className="text-foreground/60 flex items-center gap-0.5">
            <Users className="size-3.5" />
            <span className="text-sm">{players}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 px-4 pt-10 pb-4">
        <Button
          variant="ghost"
          className="bg-foreground/10 hover:bg-foreground/20 flex-1 rounded-lg py-2 text-xs font-bold dark:bg-white/5 dark:hover:bg-white/10"
          onClick={handleQuickView}
        >
          {t('quickView')}
        </Button>
        <Button className="bg-primary hover:bg-primary/80 rounded-lg p-2">
          <ShoppingCart className="size-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}

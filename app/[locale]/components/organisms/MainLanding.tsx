'use client';

import { useState, useMemo, useEffect } from 'react';
import MultiSelectComboboxTheme from '@atoms/MultiSelectComboboxThem';
import GameCard from '@molecules/GameCard';
import Portrait from '@molecules/Portrait';
import Sponsors from '@molecules/Sponsors';
import SelectPrice from '@atoms/SelectPrice';
import SelectRating from '@atoms/SelectRating';
import EmptyState from '@molecules/shared/EmptyState';
import GameCardSkeleton from '@molecules/shared/GameCardSkeleton';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function MainLanding() {
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<
    string | undefined
  >(undefined);
  const [selectedRating, setSelectedRating] = useState<string | undefined>(
    undefined
  );
  const [loading, setLoading] = useState(false);

  const games = [
    {
      id: '1',
      title: 'Neon Drifters',
      price: 59.99,
      rating: 4,
      players: '2-4',
      image: '/image1.jpg',
      reviews: 234,
      theme: 'sci-fi',
    },
    {
      id: '2',
      title: 'Elder Woods',
      price: 44.50,
      rating: 1,
      players: '2-4',
      image: '/image1.jpg',
      reviews: 189,
      theme: 'fantasy',
    },
    {
      id: '3',
      title: 'Chronicles of Valur',
      price: 85.99,
      rating: 5,
      players: '1-4',
      image: '/image1.jpg',
      reviews: 312,
      theme: 'strategy',
    },
    {
      id: '4',
      title: 'Party Masters',
      price: 29.99,
      rating: 3,
      players: '4-8',
      image: '/image1.jpg',
      reviews: 145,
      theme: 'party',
    },
    {
      id: '5',
      title: 'Deck Heroes',
      price: 39.99,
      rating: 3,
      players: '2-4',
      image: '/image1.jpg',
      reviews: 267,
      theme: 'deck-building',
    },
  ];

  // Filter games based on selected themes, price range, and rating
  const filteredGames = useMemo(() => {
    let filtered = games;

    // Filter by theme
    if (selectedThemes.length > 0) {
      filtered = filtered.filter((game) => selectedThemes.includes(game.theme));
    }

    // Filter by price range
    if (selectedPriceRange) {
      filtered = filtered.filter((game) => {
        switch (selectedPriceRange) {
          case 'under-20':
            return game.price < 20;
          case '20-50':
            return game.price >= 20 && game.price <= 50;
          case 'over-50':
            return game.price > 50;
          default:
            return true;
        }
      });
    }

    // Filter by rating
    if (selectedRating) {
      const rating = parseInt(selectedRating, 10);
      filtered = filtered.filter((game) => game.rating === rating);
    }

    return filtered;
  }, [selectedThemes, selectedPriceRange, selectedRating]);

  // Simulate loading when filters change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [selectedThemes, selectedPriceRange, selectedRating]);

  // Check if there are active filters
  const hasActiveFilters =
    selectedThemes.length > 0 ||
    selectedPriceRange !== undefined ||
    selectedRating !== undefined;

  // Show filtered empty state when filters are active but no games match
  const hasFilteredEmptyState =
    hasActiveFilters && filteredGames.length === 0;

  const t = useTranslations('Landing');

  return (
    <main className="mt-21 sm:mt-26 md:mx-20 xl:mx-35">
      <Portrait />
      <Sponsors />
      <div className="flex flex-col sm:flex-row sm:justify-between gap-3 px-4">
        <SelectPrice
          value={selectedPriceRange}
          onValueChange={setSelectedPriceRange}
          className="w-full sm:w-[250px]"
        />
        <div className="flex flex-col sm:flex-row gap-3">
          <SelectRating
            value={selectedRating}
            onValueChange={setSelectedRating}
            className="w-full sm:w-[250px]"
          />
          <MultiSelectComboboxTheme
            value={selectedThemes}
            onValueChange={setSelectedThemes}
          />
        </div>
      </div>
      <section
        id="games"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mx-auto p-5"
      >
        {loading ? (
          Array.from({ length: 4}).map((_, index) => (
            <GameCardSkeleton key={`skeleton-${index}`} />
          ))
        ) : hasFilteredEmptyState ? (
          <div className="col-span-full">
            <EmptyState
              icon={Search}
              title={t('noGamesMatchFiltersTitle')}
              description={t('noGamesMatchFiltersDescription')}
              buttonText={t('clearFilters')}
              onButtonClick={() => {
                setSelectedThemes([]);
                setSelectedPriceRange(undefined);
                setSelectedRating(undefined);
              }}
            />
          </div>
        ) : (
          filteredGames.map((game) => <GameCard key={game.id} {...game} />)
        )}
      </section>
    </main>
  );
}

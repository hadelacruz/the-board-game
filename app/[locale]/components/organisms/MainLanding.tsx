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
import PromotedGames from '@molecules/PromotedGames';
import { games } from '../../../../server/data';
import AboutUs from '@molecules/AboutUs';

export default function MainLanding() {
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<
    string | undefined
  >(undefined);
  const [selectedRating, setSelectedRating] = useState<string | undefined>(
    undefined,
  );
  const [loading, setLoading] = useState(false);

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
  const hasFilteredEmptyState = hasActiveFilters && filteredGames.length === 0;

  const t = useTranslations('Landing');

  return (
    <main className="mt-21 sm:mt-26 md:mx-20 xl:mx-35">
      <Portrait />
      <PromotedGames />
      <div className="flex flex-col gap-3 px-4 sm:flex-row sm:justify-between">
        <SelectPrice
          value={selectedPriceRange}
          onValueChange={setSelectedPriceRange}
          className="w-full sm:w-[250px]"
        />
        <div className="flex flex-col gap-3 sm:flex-row">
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
        className="mx-auto grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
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
      <AboutUs />
      <Sponsors />
    </main>
  );
}

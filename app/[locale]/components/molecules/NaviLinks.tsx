'use client';

import { LanguageButton } from '@atoms/shared/ButtonLanguage';
import ThemeToggle from '@atoms/shared/ThemeToggle';
import { useTranslations } from 'next-intl';

export default function NaviLinks() {
  const t = useTranslations('Landing');
  return (
    <nav className="hidden items-center gap-6 lg:flex">
      <ThemeToggle />
      <LanguageButton />
      <a href="#games" className="text-title text-2xl font-medium">
        {t('viewDeals')}
      </a>
    </nav>
  );
}

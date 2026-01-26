'use client';

import ButtonPrimary from '@atoms/ButtonPrimary';
import ButtonSecondary from '@atoms/ButtonSecondary';
import { useTranslations } from 'next-intl';

export default function Portrait() {
  const t = useTranslations('Landing');

  return (
    <section
      className="my-3 min-h-[770px] rounded-xl bg-cover bg-[60%] text-white sm:min-h-[770px] sm:bg-center"
      style={{
        backgroundImage: `url('/portrait.webp')`,
      }}
    >
      <div className="max-w-7xl py-20 sm:ml-13">
        <div className="max-w-85 pl-5 sm:max-w-xl">
          <h1 className="mb-13 text-5xl font-extrabold sm:text-6xl">
            {t('title')}
          </h1>
          <p className="font-regular text-text mb-40 text-xl sm:text-2xl">
            {t('descriptionPortrait')}
          </p>
          <div className="flex gap-4">
            <ButtonPrimary />
            <a href="#games">
              <ButtonSecondary />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

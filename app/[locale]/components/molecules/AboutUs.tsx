import { useTranslations } from 'next-intl';

export default function AboutUs() {
  const t = useTranslations('Landing');

  return (
    <section className="mx-auto">
      <div className="mt-20 max-w-max p-5">
        <h1 className="text-title mb-12 text-3xl font-extrabold sm:text-5xl xl:text-left">
          {t('aboutTitle')}
        </h1>
        <p className="text-text mb-8 text-lg sm:text-2xl">{t('aboutText1')}</p>
        <p className="text-text mb-8 text-lg sm:text-2xl">{t('aboutText2')}</p>
      </div>
    </section>
  );
}

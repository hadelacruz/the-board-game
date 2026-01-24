import { useTranslations } from 'next-intl';
import LinkFooter from '@atoms/shared/LinkFooter';

export default function Footer() {
  const t = useTranslations('Landing');

  return (
    <footer className="mt-auto px-10 2xl:px-35 py-5 sm:py-10">
      <span style={{ opacity: 0.7 }}>
        <div className="bg-foreground mx-auto mb-8 h-0.5 w-auto rounded-full"></div>
      </span>
      <div className="mb-9 flex flex-col items-center gap-3 text-center sm:flex-row sm:flex-wrap sm:justify-center">
        <LinkFooter
          href="/#"
          text={t('community')}
        />
        <LinkFooter href="/#" text={t('termsConditions')} />
        <LinkFooter href="/#" text={t('privacyPolicy')} />
      </div>

      <div className="text-center text-[17px] 2xl:text-xl">
        <span style={{ opacity: 0.7 }} className="text-foreground">
          {t('inc')}
        </span>
      </div>
    </footer>
  );
}

import { useTranslations } from 'next-intl';
import { Button } from '@shadcn/ui/button';

export default function ButtonPrimary() {
  const t = useTranslations('Landing');

  return (
    <a href="#games">
      <Button className="bg-primary flex h-[70px] cursor-pointer items-center justify-center rounded-full text-2xl font-extrabold text-white hover:cursor-pointer max-[580px]:h-[12vw] max-[580px]:w-[35vw] max-[580px]:min-w-[33vw] max-[580px]:text-[4vw]">
        {t('catalogueTitle')}
      </Button>
    </a>
  );
}

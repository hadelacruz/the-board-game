import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';

// Define los locales soportados
export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

// Define el locale por defecto
export const defaultLocale: Locale = 'es';

export default getRequestConfig(async ({ requestLocale }) => {
  // Valida que el locale entrante sea válido
  const locale = await requestLocale;

  if (!locale || !locales.includes(locale as Locale)) {
    notFound();
  }

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});

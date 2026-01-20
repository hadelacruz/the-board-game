import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './i18n';

export default createMiddleware({
  // Lista de todos los locales soportados
  locales,
  // Locale por defecto
  defaultLocale,
  // Configuración de redirección de locale
  localePrefix: 'always', // Siempre mostrar el prefijo de locale en la URL
});

export const config = {
  // Coincide solo con rutas internacionalizadas
  matcher: ['/', '/(es|en)/:path*'],
};

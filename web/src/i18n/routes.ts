import type { Locale, RouteKey } from './types';

const ROUTE_MAP: Record<Locale, Record<RouteKey, string>> = {
  'pt-br': {
    home: '/',
    projects: '/projetos',
    hardware: '/hardware',
    experience: '/trajetoria',
    contact: '/contato',
  },
  en: {
    home: '/en',
    projects: '/en/projects',
    hardware: '/en/hardware',
    experience: '/en/experience',
    contact: '/en/contact',
  },
};

export function getRoutePath(locale: Locale, route: RouteKey): string {
  return ROUTE_MAP[locale][route];
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'pt-br' ? 'en' : 'pt-br';
}

export function getAlternatePath(locale: Locale, route: RouteKey): string {
  return ROUTE_MAP[getAlternateLocale(locale)][route];
}

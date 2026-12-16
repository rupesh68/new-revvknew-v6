import { routing } from '../../features/i18n/routing';

export const toLocale = (v) => (routing.locales.includes(v) ? v : null);
export const defaultLocale = routing.defaultLocale;

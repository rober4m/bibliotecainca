export const locales = ['es'] as const; // add 'en' later
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';
export const dateLocale = 'es-BO'; // TODO: confirm country with the owner

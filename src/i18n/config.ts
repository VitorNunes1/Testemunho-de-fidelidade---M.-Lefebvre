export const locales = ['fr', 'en', 'pt'] as const;
export type Locale = (typeof locales)[number];

// French is the institutional primary language (origin of Mgr Lefebvre).
export const defaultLocale: Locale = 'fr';

export const localeMeta: Record<Locale, { label: string; flag: string; native: string }> = {
  fr: { label: 'Français', flag: '🇫🇷', native: 'Français' },
  en: { label: 'English', flag: '🇬🇧', native: 'English' },
  pt: { label: 'Português', flag: '🇧🇷', native: 'Português' },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

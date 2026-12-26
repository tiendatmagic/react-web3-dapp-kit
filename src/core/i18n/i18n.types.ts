import type en from '@/core/i18n/en.json';

export type SupportedLang = 'en' | 'vi';

export type TranslationDictionary = typeof en;

export interface LanguageOption {
  code: SupportedLang;
  shortLabel: string;
  nativeName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'vi', shortLabel: 'VI', nativeName: 'Tiếng Việt' },
];

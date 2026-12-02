export const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧', locale: 'en-GB' },
  { code: 'fr', label: 'Français', flag: '🇫🇷', locale: 'fr-FR' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', locale: 'de-DE' },
  { code: 'es', label: 'Español', flag: '🇪🇸', locale: 'es-ES' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹', locale: 'it-IT' },
  { code: 'pt', label: 'Português', flag: '🇵🇹', locale: 'pt-PT' },
  { code: 'nl', label: 'Nederlands', flag: '🇳🇱', locale: 'nl-NL' },
  { code: 'pl', label: 'Polski', flag: '🇵🇱', locale: 'pl-PL' },
  { code: 'cs', label: 'Čeština', flag: '🇨🇿', locale: 'cs-CZ' },
  { code: 'sk', label: 'Slovenčina', flag: '🇸🇰', locale: 'sk-SK' },
  { code: 'hu', label: 'Magyar', flag: '🇭🇺', locale: 'hu-HU' },
  { code: 'ro', label: 'Română', flag: '🇷🇴', locale: 'ro-RO' },
  { code: 'bg', label: 'Български', flag: '🇧🇬', locale: 'bg-BG' },
  { code: 'el', label: 'Ελληνικά', flag: '🇬🇷', locale: 'el-GR' },
  { code: 'sv', label: 'Svenska', flag: '🇸🇪', locale: 'sv-SE' },
  { code: 'da', label: 'Dansk', flag: '🇩🇰', locale: 'da-DK' },
  { code: 'fi', label: 'Suomi', flag: '🇫🇮', locale: 'fi-FI' },
  { code: 'et', label: 'Eesti', flag: '🇪🇪', locale: 'et-EE' },
  { code: 'lv', label: 'Latviešu', flag: '🇱🇻', locale: 'lv-LV' },
  { code: 'lt', label: 'Lietuvių', flag: '🇱🇹', locale: 'lt-LT' },
  { code: 'sl', label: 'Slovenščina', flag: '🇸🇮', locale: 'sl-SI' },
  { code: 'hr', label: 'Hrvatski', flag: '🇭🇷', locale: 'hr-HR' },
  { code: 'ga', label: 'Gaeilge', flag: '🇮🇪', locale: 'ga-IE' },
  { code: 'mt', label: 'Malti', flag: '🇲🇹', locale: 'mt-MT' },
  { code: 'nb', label: 'Norsk bokmål', flag: '🇳🇴', locale: 'nb-NO' },
  { code: 'uk', label: 'Українська', flag: '🇺🇦', locale: 'uk-UA' },
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷', locale: 'tr-TR' },
] as const;

export type Lang = typeof LANGUAGES[number]['code'];

export const isLang = (value: unknown): value is Lang =>
  LANGUAGES.some(language => language.code === value);

export const getLocale = (lang: Lang): string =>
  LANGUAGES.find(language => language.code === lang)?.locale ?? 'en-GB';

export const getStoredLang = (): Lang => {
  try {
    const stored = localStorage.getItem('lang');
    return isLang(stored) ? stored : 'en';
  } catch {
    return 'en';
  }
};
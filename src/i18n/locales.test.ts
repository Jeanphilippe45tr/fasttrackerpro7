import { afterEach, describe, expect, it } from 'vitest';
import { LANGUAGES, getLocale, getStoredLang, isLang } from './locales';

afterEach(() => localStorage.clear());

describe('European language selection', () => {
  it('preserves the three original languages', () => {
    for (const code of ['en', 'fr', 'de']) expect(isLang(code)).toBe(true);
  });

  it('restores every supported language from storage', () => {
    for (const { code } of LANGUAGES) {
      localStorage.setItem('lang', code);
      expect(getStoredLang()).toBe(code);
    }
  });

  it('falls back safely for an unsupported saved language', () => {
    localStorage.setItem('lang', 'invalid');
    expect(getStoredLang()).toBe('en');
  });

  it('includes all 24 official EU languages and the additional European choices', () => {
    const codes = ['en', 'fr', 'de', 'es', 'it', 'pt', 'nl', 'pl', 'cs', 'sk', 'hu', 'ro', 'bg', 'el', 'sv', 'da', 'fi', 'et', 'lv', 'lt', 'sl', 'hr', 'ga', 'mt', 'nb', 'uk', 'tr'];
    expect(LANGUAGES.map(language => language.code).sort()).toEqual(codes.sort());
  });

  it('uses valid locale tags for date and number formatting', () => {
    for (const { code } of LANGUAGES) {
      expect(Intl.getCanonicalLocales(getLocale(code))).toHaveLength(1);
      expect(() => new Intl.DateTimeFormat(getLocale(code)).format(new Date('2026-12-02'))).not.toThrow();
    }
  });
});
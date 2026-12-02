import { describe, expect, it } from 'vitest';
import { LANGUAGES, translations } from './translations';

describe('Complete language dictionary coverage', () => {
  it('provides a dictionary for every selectable language', () => {
    expect(Object.keys(translations).sort()).toEqual(LANGUAGES.map(language => language.code).sort());
  });

  for (const { code } of LANGUAGES) {
    it(`covers every public, admin, tracking and invoice key in ${code}`, () => {
      const dictionary = translations[code];
      expect(Object.keys(dictionary).sort()).toEqual(Object.keys(translations.en).sort());
      expect(Object.values(dictionary).every(value => typeof value === 'string' && value.trim().length > 0)).toBe(true);
    });
  }
});
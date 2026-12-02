import React from 'react';
import { act, cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { LanguageProvider, useLang } from './LanguageContext';
import { LANGUAGES, type Lang } from './translations';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('Language choice persistence', () => {
  it('applies every available choice and restores it on the next visit', () => {
    let current: ReturnType<typeof useLang> | undefined;
    function Probe() {
      current = useLang();
      return null;
    }
    const first = render(<LanguageProvider><Probe /></LanguageProvider>);
    for (const { code } of LANGUAGES) {
      act(() => current?.setLang(code as Lang));
      expect(current?.lang).toBe(code);
      expect(localStorage.getItem('lang')).toBe(code);
      expect(document.documentElement.lang).toBe(code);
    }
    const lastLanguage = current?.lang;
    first.unmount();
    render(<LanguageProvider><Probe /></LanguageProvider>);
    expect(current?.lang).toBe(lastLanguage);
  });
});
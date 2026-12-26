import { parsePreference, resolveLanguage } from '@/core/i18n/resolve-language';

describe('resolveLanguage', () => {
  it('follows the first supported device language', () => {
    expect(resolveLanguage('system', ['de', 'fr', 'en'])).toBe('fr');
  });

  it('falls back to English', () => {
    expect(resolveLanguage('system', ['de', null])).toBe('en');
    expect(resolveLanguage('system', [])).toBe('en');
  });

  it('lets the user override the device', () => {
    expect(resolveLanguage('en', ['fr'])).toBe('en');
  });
});

describe('parsePreference', () => {
  it('accepts supported languages only', () => {
    expect(parsePreference('fr')).toBe('fr');
    expect(parsePreference('xx')).toBe('system');
    expect(parsePreference(null)).toBe('system');
  });
});

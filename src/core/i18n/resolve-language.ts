export const LANGUAGES = ['en', 'fr'] as const;
export type Language = (typeof LANGUAGES)[number];
export type LanguagePreference = Language | 'system';

export function parsePreference(stored: string | null): LanguagePreference {
  return LANGUAGES.find((language) => language === stored) ?? 'system';
}

/** Picks the first supported language the user reads. English is the fallback. */
export function resolveLanguage(
  preference: LanguagePreference,
  deviceLanguages: readonly (string | null)[],
): Language {
  if (preference !== 'system') return preference;
  for (const code of deviceLanguages) {
    const match = LANGUAGES.find((language) => language === code?.toLowerCase());
    if (match) return match;
  }
  return 'en';
}

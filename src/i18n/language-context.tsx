import { useLocales } from 'expo-localization';
import { createContext, use, useState, type ReactNode } from 'react';

import {
  parsePreference,
  resolveLanguage,
  type Language,
  type LanguagePreference,
} from '@/core/i18n/resolve-language';
import { en, type Translations } from '@/i18n/en';
import { fr } from '@/i18n/fr';
import { settingsStorage } from '@/services/settings/settings-storage';

const STORAGE_KEY = 'language';
const TRANSLATIONS: Record<Language, Translations> = { en, fr };

interface LanguageContextValue {
  t: Translations;
  language: Language;
  preference: LanguagePreference;
  setPreference: (preference: LanguagePreference) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locales = useLocales();
  const [preference, setPreferenceState] = useState(() =>
    parsePreference(settingsStorage.get(STORAGE_KEY)),
  );
  const language = resolveLanguage(
    preference,
    locales.map((locale) => locale.languageCode),
  );

  function setPreference(next: LanguagePreference) {
    setPreferenceState(next);
    settingsStorage.set(STORAGE_KEY, next);
  }

  return (
    <LanguageContext value={{ t: TRANSLATIONS[language], language, preference, setPreference }}>
      {children}
    </LanguageContext>
  );
}

export function useLanguage(): LanguageContextValue {
  const value = use(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}

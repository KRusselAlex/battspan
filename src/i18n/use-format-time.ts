import { useLanguage } from '@/i18n/language-context';

export function useFormatTime() {
  const { language } = useLanguage();
  return (at: number) =>
    new Date(at).toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' });
}

export function useFormatDate() {
  const { language } = useLanguage();
  return (at: number | string) =>
    new Date(at).toLocaleDateString(language, { day: 'numeric', month: 'short', year: 'numeric' });
}

import { useMediaStore } from '../store/useMediaStore';
import { fr, en, type TranslationKey, type Translations } from './translations';
import { pt } from './pt';
import { es } from './es';
import { setStoredLanguage, type Language } from '../utils/storage';

const DICTS: Record<Language, Translations> = { fr, en, pt, es };

/** BCP 47 locale used for numbers and dates */
export const LOCALES: Record<Language, string> = { fr: 'fr-FR', en: 'en-US', pt: 'pt-BR', es: 'es-ES' };

export type { Language, TranslationKey };

export type TranslateVars = Record<string, string | number>;

export function translate(language: Language, key: TranslationKey, vars?: TranslateVars): string {
  const template = DICTS[language]?.[key] ?? fr[key];
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

export function useTranslation() {
  const language = useMediaStore((s) => s.language);
  const setLanguage = useMediaStore((s) => s.setLanguage);

  const changeLanguage = (next: Language) => {
    setStoredLanguage(next);
    setLanguage(next);
  };

  const t = (key: TranslationKey, vars?: TranslateVars): string => translate(language, key, vars);

  return { language, changeLanguage, t };
}

import type { PresetId } from '@whatmedia/config';
import { presets } from '@whatmedia/config';

export type Language = 'fr' | 'en' | 'pt' | 'es';
export const LANGUAGES: Language[] = ['fr', 'en', 'pt', 'es'];

export const STORAGE_KEYS = {
  LANGUAGE: 'whatmedia:lang',
  LAST_PRESET: 'whatmedia:preset',
} as const;

export function getStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    if (stored && (LANGUAGES as string[]).includes(stored)) return stored as Language;
  } catch {
    // Storage blocked (private mode): fall through to the browser language
  }
  return detectBrowserLanguage();
}

/** FR by default; EN when the browser prefers English (PRD US-08) */
export function detectBrowserLanguage(): Language {
  try {
    const langs =
      typeof navigator !== 'undefined' ? (navigator.languages?.length ? navigator.languages : [navigator.language]) : [];
    for (const l of langs) {
      const code = l?.toLowerCase() ?? '';
      if (code.startsWith('fr')) return 'fr';
      if (code.startsWith('en')) return 'en';
      if (code.startsWith('pt')) return 'pt';
      if (code.startsWith('es')) return 'es';
    }
    return 'fr';
  } catch {
    return 'fr';
  }
}

export function setStoredLanguage(lang: Language): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  } catch {
    // Ignore storage issues
  }
}

export function getStoredPreset(): PresetId {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.LAST_PRESET);
    if (stored && stored in presets && presets[stored]?.kind === 'video') {
      return stored as PresetId;
    }
    return 'status-hd';
  } catch {
    return 'status-hd';
  }
}

export function setStoredPreset(presetId: PresetId): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_PRESET, presetId);
  } catch {
    // Ignore storage issues
  }
}

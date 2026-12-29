import { createContext } from 'react';
import { Lang, TranslationKey, makeT } from '@/lib/i18n';

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TranslationKey) => string;
}

export const LangContext = createContext<LangContextValue | null>(null);

export function langValue(lang: Lang, setLang: (l: Lang) => void): LangContextValue {
  return { lang, setLang, t: makeT(lang) };
}

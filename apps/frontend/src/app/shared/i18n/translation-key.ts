import type en from 'public/i18n/en.json';

export type TranslationKey = keyof typeof en;
export type TranslationParams = Readonly<Record<string, string | number>>;
export type Translate = (key: TranslationKey, params?: TranslationParams) => string;

export interface Translator {
  readonly translate: Translate;
  readonly locale: string;
}

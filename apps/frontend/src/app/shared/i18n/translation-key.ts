export type TranslationParams = Readonly<Record<string, string | number>>;
export type Translate = (key: string, params?: TranslationParams) => string;

export interface Translator {
  readonly translate: Translate;
  readonly locale: string;
}

import type en from 'public/i18n/en.json';
import type fr from 'public/i18n/fr.json';

type AssertNever<T extends never> = T;

export type FrenchHasEveryEnglishKey = AssertNever<Exclude<keyof typeof en, keyof typeof fr>>;
export type FrenchHasNoExtraKey = AssertNever<Exclude<keyof typeof fr, keyof typeof en>>;

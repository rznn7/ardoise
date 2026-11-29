import { type EnvironmentProviders, isDevMode } from '@angular/core';
import { provideTransloco } from '@jsverse/transloco';
import { provideTranslocoMessageformat } from '@jsverse/transloco-messageformat';

import { DEFAULT_LANGUAGE, LANGUAGES } from './languages';
import { JsonTranslationLoader } from './transloco-loader';

export const AVAILABLE_LANGS = LANGUAGES.map(({ code }) => code);

export function provideI18n(): EnvironmentProviders[] {
  return [
    ...provideTransloco({
      config: {
        availableLangs: AVAILABLE_LANGS,
        defaultLang: DEFAULT_LANGUAGE,
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
        missingHandler: { logMissingKey: false },
      },
      loader: JsonTranslationLoader,
    }),
    provideTranslocoMessageformat(),
  ];
}

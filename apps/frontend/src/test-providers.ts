import { importProvidersFrom } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslocoService, TranslocoTestingModule } from '@jsverse/transloco';
import { provideTranslocoMessageformat } from '@jsverse/transloco-messageformat';
import en from 'public/i18n/en.json';
import fr from 'public/i18n/fr.json';
import { formatLocaleOf, type Language } from 'src/app/shared/i18n/languages';
import { AVAILABLE_LANGS } from 'src/app/shared/i18n/provide-i18n';
import { type Translator } from 'src/app/shared/i18n/translation-key';

export default [
  importProvidersFrom(
    TranslocoTestingModule.forRoot({
      langs: { en, fr },
      preloadLangs: true,
      translocoConfig: {
        availableLangs: AVAILABLE_LANGS,
        defaultLang: 'en',
        reRenderOnLangChange: true,
      },
    }),
  ),
  provideTranslocoMessageformat(),
];

export function translatorFor(language: Language): Translator {
  const transloco = TestBed.inject(TranslocoService);
  return {
    locale: formatLocaleOf(language, []),
    translate: (key, params) => {
      transloco.setActiveLang(language);
      return transloco.translate(key, params, language);
    },
  };
}

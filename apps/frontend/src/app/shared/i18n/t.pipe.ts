import { Pipe, type PipeTransform } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { type TranslationKey, type TranslationParams } from './translation-key';

@Pipe({ name: 't', pure: false })
export class TPipe extends TranslocoPipe implements PipeTransform {
  override transform(key: TranslationKey, params?: TranslationParams): string {
    return super.transform(key, params);
  }
}

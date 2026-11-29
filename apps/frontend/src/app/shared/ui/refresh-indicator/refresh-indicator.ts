import { Component, computed, input } from '@angular/core';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { TPipe } from 'src/app/shared/i18n/t.pipe';

export const REFRESHING_HEIGHT = 56;

@Component({
  selector: 'app-refresh-indicator',
  imports: [TPipe, HlmSpinnerImports],
  template: `
    @if (height() > 0) {
      <div
        role="status"
        class="flex shrink-0 items-center justify-center overflow-hidden"
        [attr.aria-label]="refreshing() ? ('ui.refreshing' | t) : ('ui.pullToRefresh' | t)"
        [style.height.px]="height()"
      >
        <hlm-spinner aria-hidden="true" />
      </div>
    }
  `,
})
export class RefreshIndicator {
  readonly distance = input(0);
  readonly refreshing = input(false);

  protected readonly height = computed(() =>
    this.refreshing() ? REFRESHING_HEIGHT : this.distance(),
  );
}

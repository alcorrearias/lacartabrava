import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" class="to-top" aria-label="Back to top">
      <i class="bi bi-arrow-up"></i>
    </button>
  `,
})
export class BackToTopComponent {}

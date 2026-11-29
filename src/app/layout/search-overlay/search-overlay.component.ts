import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-search-overlay',
  standalone: true,
  imports: [RouterLink, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="search-overlay" role="dialog" aria-label="Search" inert>
      <button type="button" class="icon-btn search-close" aria-label="Close search">
        <i class="bi bi-x-lg"></i>
      </button>
      <form class="position-relative" role="search" (ngSubmit)="onSearch()">
        <label class="visually-hidden" for="site-search">Search</label>
        <input
          id="site-search"
          type="search"
          name="s"
          placeholder="Type to search..."
          autocomplete="off"
          [ngModel]="query()"
          (ngModelChange)="query.set($event)"
        />
        <button class="search-submit" type="submit" aria-label="Submit search">
          <i class="bi bi-arrow-right"></i>
        </button>
        <div class="search-tags">
          Popular:
          <a routerLink="/services" (click)="closeOverlay()">Branding</a>
          <a routerLink="/portfolio-grid-3" (click)="closeOverlay()">Web Design</a>
          <a routerLink="/blog-grid" (click)="closeOverlay()">UI / UX</a>
          <a routerLink="/pricing" (click)="closeOverlay()">Pricing</a>
        </div>
      </form>
    </div>
  `,
})
export class SearchOverlayComponent {
  private readonly router = inject(Router);
  readonly query = signal('');

  onSearch(): void {
    const q = this.query().trim();
    this.closeOverlay();
    void this.router.navigate(['/search-results'], {
      queryParams: q ? { s: q } : {},
    });
  }

  closeOverlay(): void {
    const el = document.querySelector<HTMLElement>('.search-overlay');
    if (el) {
      el.classList.remove('is-open');
      el.setAttribute('inert', '');
    }
  }
}

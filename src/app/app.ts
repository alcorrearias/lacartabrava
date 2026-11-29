import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { TemplateInteractionsService } from './core/services/template-interactions.service';
import { ThemeService } from './core/services/theme.service';
import { BackToTopComponent } from './layout/back-to-top/back-to-top.component';
import { SearchOverlayComponent } from './layout/search-overlay/search-overlay.component';
import { FooterVariant, SiteFooterComponent } from './layout/site-footer/site-footer.component';
import { HeaderVariant, SiteHeaderComponent } from './layout/site-header/site-header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SiteHeaderComponent, SiteFooterComponent, SearchOverlayComponent, BackToTopComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly meta = inject(Meta);
  private readonly destroyRef = inject(DestroyRef);
  private readonly interactions = inject(TemplateInteractionsService);
  // Ensure ThemeService initializes on app boot
  protected readonly theme = inject(ThemeService);

  readonly headerVariant = signal<HeaderVariant>('transparent');
  readonly footerVariant = signal<FooterVariant>('dark');

  constructor() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.syncRouteMetadata();
        // Wait for Angular to render the new route's DOM before binding interactions & GSAP
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            this.interactions.initRoute();
          });
        });
      });

    afterNextRender(() => {
      this.syncRouteMetadata();
      this.interactions.initRoute();
    });

    this.destroyRef.onDestroy(() => {
      this.interactions.teardown();
    });
  }

  private syncRouteMetadata(): void {
    let route = this.activatedRoute;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const data = route.snapshot.data;
    this.headerVariant.set((data['header'] as HeaderVariant) ?? 'transparent');
    this.footerVariant.set((data['footer'] as FooterVariant) ?? 'dark');

    const desc = data['description'] as string | undefined;
    if (desc) {
      this.meta.updateTag({ name: 'description', content: desc });
    }
  }
}

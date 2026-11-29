import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { ThemeService } from './core/services/theme.service';
import { SupabaseService } from './core/supabase/supabase.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app shell', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render header, router-outlet, footer, search overlay, and back-to-top', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-site-header')).toBeTruthy();
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
    expect(compiled.querySelector('app-site-footer')).toBeTruthy();
    expect(compiled.querySelector('app-search-overlay')).toBeTruthy();
    expect(compiled.querySelector('app-back-to-top')).toBeTruthy();
  });

  it('should initialize SupabaseService safely when placeholders are present', () => {
    const supabase = TestBed.inject(SupabaseService);
    expect(supabase.isConfigured()).toBe(false);
    expect(supabase.isAuthenticated()).toBe(false);
  });

  it('should toggle dark/light theme in ThemeService', () => {
    const theme = TestBed.inject(ThemeService);
    const initial = theme.theme();
    theme.toggleTheme();
    expect(theme.theme()).not.toBe(initial);
  });
});

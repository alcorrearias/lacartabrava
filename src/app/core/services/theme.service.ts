import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type SimplyTheme = 'light' | 'dark';
export type SimplyColor = 'indigo' | 'teal' | 'coral' | 'blue' | 'emerald' | 'rose' | 'orange';
export type SimplyAnimation = 'simple' | 'gsap';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);

  readonly theme = signal<SimplyTheme>('light');
  readonly color = signal<SimplyColor>('indigo');
  readonly animation = signal<SimplyAnimation>('gsap');

  constructor() {
    const root = this.doc.documentElement;
    const savedTheme = (this.readStorage('simply-theme') || root.getAttribute('data-bs-theme') || 'light') as SimplyTheme;
    const savedColor = (this.readStorage('simply-color') || root.getAttribute('data-color') || 'indigo') as SimplyColor;
    const savedAnim = (this.readStorage('simply-animation') || root.getAttribute('data-animation') || 'gsap') as SimplyAnimation;

    this.setTheme(savedTheme, false);
    this.setColor(savedColor, false);
    this.setAnimation(savedAnim, false);
  }

  toggleTheme(): void {
    this.setTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  setTheme(next: SimplyTheme, persist = true): void {
    this.theme.set(next);
    this.doc.documentElement.setAttribute('data-bs-theme', next);
    if (persist) this.writeStorage('simply-theme', next);
  }

  setColor(next: SimplyColor, persist = true): void {
    this.color.set(next);
    this.doc.documentElement.setAttribute('data-color', next);
    if (persist) this.writeStorage('simply-color', next);
  }

  setAnimation(next: SimplyAnimation, persist = true): void {
    this.animation.set(next);
    this.doc.documentElement.setAttribute('data-animation', next);
    if (persist) this.writeStorage('simply-animation', next);
  }

  private readStorage(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private writeStorage(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage may be blocked in private browsing
    }
  }
}

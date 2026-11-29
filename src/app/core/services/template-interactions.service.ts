import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import * as bootstrap from 'bootstrap';
import Swiper from 'swiper';
import { A11y, Autoplay, EffectFade, Navigation, Pagination, Thumbs } from 'swiper/modules';
import type { SwiperOptions } from 'swiper/types';
import { SupabaseService } from '../supabase/supabase.service';
import { GsapAnimationsService } from './gsap-animations.service';
import { ThemeService } from './theme.service';

/**
 * Pure TypeScript / Angular implementation of all Simply template UI interactions
 * (Bootstrap 5 JS, Swiper, IntersectionObserver reveals/counters/bars, filters, pricing switch,
 * lightbox, full-screen menu, rotating words, video controls, shop demo, and Supabase-connected forms).
 * Zero jQuery dependency, with full teardown on every Angular route change.
 */
@Injectable({ providedIn: 'root' })
export class TemplateInteractionsService {
  private readonly doc = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly theme = inject(ThemeService);
  private readonly gsapService = inject(GsapAnimationsService);
  private readonly supabase = inject(SupabaseService);

  private abortController: AbortController | null = null;
  private observers: IntersectionObserver[] = [];
  private swipers: Swiper[] = [];
  private timers: number[] = [];
  private tooltips: bootstrap.Tooltip[] = [];
  private lightboxEl: HTMLElement | null = null;

  teardown(): void {
    this.abortController?.abort();
    this.abortController = null;

    this.observers.forEach((o) => o.disconnect());
    this.observers = [];

    this.swipers.forEach((s) => {
      try {
        s.destroy(true, true);
      } catch {
        // noop
      }
    });
    this.swipers = [];

    this.timers.forEach((id) => clearInterval(id));
    this.timers = [];

    this.tooltips.forEach((t) => {
      try {
        t.dispose();
      } catch {
        // noop
      }
    });
    this.tooltips = [];

    this.lightboxEl?.remove();
    this.lightboxEl = null;

    // Close any open Bootstrap overlays/backdrops on navigation
    this.doc.querySelectorAll<HTMLElement>('.offcanvas.show').forEach((el) => {
      bootstrap.Offcanvas.getInstance(el)?.hide();
    });
    this.doc.querySelectorAll<HTMLElement>('.modal.show').forEach((el) => {
      bootstrap.Modal.getInstance(el)?.hide();
    });
    this.doc.body.classList.remove('menu-open', 'has-sticky-atc');

    this.gsapService.destroy();
  }

  initRoute(): void {
    this.teardown();
    const win = this.doc.defaultView;
    if (!win) return;

    this.abortController = new AbortController();
    const { signal } = this.abortController;
    const reduceMotion =
      typeof win.matchMedia === 'function' ? win.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
    const gsapMode = this.gsapService.shouldUseGsap();

    // Mark JS ready so fallback no-anim never triggers
    (win as Window & { simplyReady?: boolean }).simplyReady = true;

    // 1. Scroll header + back-to-top + reading progress
    this.initScrollState(win, signal);

    // 2. Dark mode toggle buttons
    this.doc.querySelectorAll<HTMLElement>('.theme-toggle').forEach((btn) => {
      btn.addEventListener('click', () => this.theme.toggleTheme(), { signal });
    });

    // 3. Search overlay
    this.initSearchOverlay(signal);

    // 4. Reveal, counters, skill bars, process steps
    this.initRevealsAndSteps(win, reduceMotion, gsapMode);

    // 5. Portfolio / gallery filters
    this.initFilters(signal);

    // 6. Pricing monthly/yearly toggle
    this.initPricingToggle(signal);

    // 7. Swiper sliders
    this.initSliders(reduceMotion);

    // 8. Lightbox
    this.initLightbox(signal);

    // 9. Forms (data-demo-form -> routed through SupabaseService)
    this.initForms(signal);

    // 10. Full-screen menu (header 5)
    this.initFullMenu(signal);

    // 11. Rotating words
    this.initRotators(reduceMotion);

    // 12. Background video & video modals
    this.initVideos(win, reduceMotion, signal);

    // 13. Shop interactions (qty, add-to-cart, mini-cart, quick-view, wishlist, cart, checkout, countdown, estimate)
    this.initShopAndUtilities(win, reduceMotion, signal);

    // 14. Desktop dropdown hover & Bootstrap tooltips + year
    this.initNavigationAndTooltips(win, signal);

    // 15. GSAP 3 animations (if enabled)
    if (gsapMode) {
      const mainEl = this.doc.querySelector<HTMLElement>('main') ?? this.doc.body;
      this.gsapService.initPage(mainEl);
    }
  }

  private initScrollState(win: Window, signal: AbortSignal): void {
    const header = this.doc.querySelector<HTMLElement>('.site-header');
    const toTop = this.doc.querySelector<HTMLElement>('.to-top');
    const progress = this.doc.querySelector<HTMLElement>('.reading-progress');
    let ticking = false;

    const onScroll = () => {
      const y = win.scrollY || this.doc.documentElement.scrollTop || 0;
      header?.classList.toggle('is-scrolled', y > 20);
      toTop?.classList.toggle('is-visible', y > 600);
      if (progress) {
        const h = this.doc.documentElement.scrollHeight - win.innerHeight;
        progress.style.transform = `scaleX(${h > 0 ? Math.min(y / h, 1) : 0})`;
      }
      ticking = false;
    };

    win.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          win.requestAnimationFrame(onScroll);
          ticking = true;
        }
      },
      { passive: true, signal }
    );
    win.requestAnimationFrame(onScroll);

    toTop?.addEventListener('click', () => win.scrollTo({ top: 0, behavior: 'smooth' }), { signal });
  }

  private initSearchOverlay(signal: AbortSignal): void {
    const search = this.doc.querySelector<HTMLElement>('.search-overlay');
    if (!search) return;

    const openSearch = () => {
      search.classList.add('is-open');
      search.removeAttribute('inert');
      setTimeout(() => search.querySelector<HTMLInputElement>('input')?.focus(), 100);
    };
    const closeSearch = () => {
      search.classList.remove('is-open');
      search.setAttribute('inert', '');
    };

    this.doc.querySelectorAll<HTMLElement>('[data-search-open]').forEach((btn) => {
      btn.addEventListener('click', openSearch, { signal });
    });
    search.querySelector('.search-close')?.addEventListener('click', closeSearch, { signal });
    search.addEventListener(
      'click',
      (e) => {
        if (e.target === search) closeSearch();
      },
      { signal }
    );
    this.doc.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && search.classList.contains('is-open')) closeSearch();
      },
      { signal }
    );
  }

  private initRevealsAndSteps(win: Window, reduceMotion: boolean, gsapMode: boolean): void {
    const countUp = (el: HTMLElement) => {
      const raw = el.getAttribute('data-count') ?? '0';
      const end = parseFloat(raw) || 0;
      const decimals = (raw.split('.')[1] ?? '').length;
      if (reduceMotion) {
        el.textContent = end.toFixed(decimals);
        return;
      }
      let start: number | null = null;
      const step = (ts: number) => {
        if (start === null) start = ts;
        const p = Math.min((ts - start) / 1600, 1);
        el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(decimals);
        if (p < 1) win.requestAnimationFrame(step);
      };
      win.requestAnimationFrame(step);
    };

    const show = (el: HTMLElement) => {
      if (el.dataset['simplyShown']) return;
      el.dataset['simplyShown'] = '1';
      if (el.hasAttribute('data-count')) countUp(el);
      else if (el.hasAttribute('data-width')) el.style.width = el.getAttribute('data-width') ?? '0%';
      else el.classList.add('is-visible');
    };

    const selector = gsapMode ? '[data-count], [data-width]' : '.reveal, [data-count], [data-width]';
    const watched = Array.from(this.doc.querySelectorAll<HTMLElement>(selector));

    if ('IntersectionObserver' in win && watched.length) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            show(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
      );
      watched.forEach((el) => io.observe(el));
      this.observers.push(io);

      setTimeout(() => {
        watched.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < win.innerHeight && r.bottom > 0) {
            show(el);
            io.unobserve(el);
          }
        });
      }, 350);
    } else {
      watched.forEach(show);
    }

    // Process steps
    this.doc.querySelectorAll<HTMLElement>('.steps').forEach((steps) => {
      if (!steps.querySelector('.steps__track')) {
        const track = this.doc.createElement('span');
        track.className = 'steps__track';
        track.setAttribute('aria-hidden', 'true');
        track.innerHTML = '<span class="steps__fill"></span>';
        steps.appendChild(track);
      }
      Array.from(steps.children)
        .filter((c): c is HTMLElement => c.classList.contains('step'))
        .forEach((step, i) => step.style.setProperty('--i', String(i)));

      if (gsapMode) return;
      if ('IntersectionObserver' in win) {
        const stepIo = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              steps.classList.add('is-run');
              stepIo.disconnect();
            }
          },
          { threshold: 0.4 }
        );
        stepIo.observe(steps);
        this.observers.push(stepIo);
      } else {
        steps.classList.add('is-run');
      }
    });
  }

  private initFilters(signal: AbortSignal): void {
    this.doc.querySelectorAll<HTMLElement>('[data-filter-group]').forEach((group) => {
      const targetSel = group.getAttribute('data-filter-group');
      if (!targetSel) return;
      const target = this.doc.querySelector<HTMLElement>(targetSel);
      if (!target) return;
      const btns = Array.from(group.querySelectorAll<HTMLElement>('.filter-btn'));

      btns.forEach((btn) => {
        btn.addEventListener(
          'click',
          () => {
            const cat = btn.getAttribute('data-filter') ?? '*';
            btns.forEach((b) => {
              b.classList.remove('is-active');
              b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('is-active');
            btn.setAttribute('aria-pressed', 'true');

            target.querySelectorAll<HTMLElement>('[data-cat]').forEach((item) => {
              const cats = (item.getAttribute('data-cat') ?? '').split(' ');
              const visible = cat === '*' || cats.includes(cat);
              item.classList.toggle('is-hidden', !visible);
              if (visible) item.classList.add('is-visible');
            });
          },
          { signal }
        );
      });
    });
  }

  private initPricingToggle(signal: AbortSignal): void {
    this.doc.querySelectorAll<HTMLElement>('.billing-toggle .switch').forEach((sw) => {
      sw.addEventListener(
        'click',
        () => {
          const scope = sw.closest('section') ?? this.doc.body;
          const yearly = sw.getAttribute('aria-checked') !== 'true';
          const key = yearly ? 'data-yearly' : 'data-monthly';
          sw.setAttribute('aria-checked', yearly ? 'true' : 'false');

          scope.querySelectorAll<HTMLElement>('[data-billing]').forEach((el) => {
            el.classList.toggle('is-on', el.getAttribute('data-billing') === (yearly ? 'yearly' : 'monthly'));
          });

          scope.querySelectorAll<HTMLElement>('.price').forEach((p) => {
            const amount = p.querySelector<HTMLElement>('.price__amount');
            const per = p.querySelector<HTMLElement>('.price__per');
            if (!amount) return;
            p.classList.add('is-switching');
            setTimeout(() => {
              const aVal = amount.getAttribute(key);
              const pVal = per?.getAttribute(key);
              if (aVal !== null) amount.textContent = aVal;
              if (per && pVal != null) per.textContent = pVal;
              p.classList.remove('is-switching');
            }, 180);
          });
        },
        { signal }
      );
    });
  }

  private initSliders(reduceMotion: boolean): void {
    const autoplay = (delay: number) =>
      reduceMotion ? false : { delay, disableOnInteraction: true, pauseOnMouseEnter: true };
    const pad2 = (n: number) => `0${n}`.slice(-2);

    this.doc.querySelectorAll<HTMLElement>('[data-swiper]').forEach((el) => {
      const type = el.getAttribute('data-swiper') ?? '';
      const wrap = el.closest<HTMLElement>('[data-slider]') ?? el.parentElement ?? el;
      const opts: SwiperOptions = {
        modules: [Navigation, Pagination, Autoplay, EffectFade, Thumbs, A11y],
        a11y: { enabled: true },
      };

      if (type === 'testimonials') {
        Object.assign(opts, { loop: true, speed: 700, spaceBetween: 24, autoplay: autoplay(6000) });
      } else if (type === 'cards') {
        Object.assign(opts, {
          speed: 700,
          spaceBetween: 24,
          slidesPerView: 1.1,
          autoplay: autoplay(5000),
          breakpoints: { 576: { slidesPerView: 1.6 }, 768: { slidesPerView: 2.2 }, 1200: { slidesPerView: 3 } },
        });
      } else if (type === 'logos') {
        Object.assign(opts, {
          loop: true,
          speed: 4000,
          slidesPerView: 2,
          spaceBetween: 32,
          allowTouchMove: false,
          autoplay: reduceMotion ? false : { delay: 0, disableOnInteraction: false },
          breakpoints: { 576: { slidesPerView: 3 }, 992: { slidesPerView: 5 } },
        });
      } else if (type === 'hero') {
        const bar = wrap.querySelector<HTMLElement>('.hero-progress span');
        Object.assign(opts, {
          loop: true,
          speed: 1100,
          effect: 'fade',
          fadeEffect: { crossFade: true },
          autoplay: autoplay(6500),
          on: {
            autoplayTimeLeft: (_s: Swiper, _time: number, ratio: number) => {
              if (bar) bar.style.transform = `scaleX(${1 - ratio})`;
            },
          },
        });
      } else if (type === 'gallery') {
        const thumbsEl = wrap.querySelector<HTMLElement>('.gallery-thumbs');
        Object.assign(opts, { speed: 700, spaceBetween: 16, loop: false });
        if (thumbsEl) {
          const thumbsSwiper = new Swiper(thumbsEl, {
            spaceBetween: 12,
            slidesPerView: 3,
            watchSlidesProgress: true,
            breakpoints: { 768: { slidesPerView: 5 } },
          });
          this.swipers.push(thumbsSwiper);
          opts.thumbs = { swiper: thumbsSwiper };
        }
      }

      const prev = wrap.querySelector<HTMLElement>('.slider-prev');
      const next = wrap.querySelector<HTMLElement>('.slider-next');
      const dots = wrap.querySelector<HTMLElement>('.slider-dots');
      const fraction = wrap.querySelector<HTMLElement>('.slider-fraction');

      if (prev && next) opts.navigation = { prevEl: prev, nextEl: next };
      if (dots) opts.pagination = { el: dots, clickable: true };
      if (fraction) {
        opts.pagination = {
          el: fraction,
          type: 'fraction',
          formatFractionCurrent: pad2,
          formatFractionTotal: pad2,
        };
      }

      this.swipers.push(new Swiper(el, opts));
    });

    this.gsapService.refresh();
  }

  private initLightbox(signal: AbortSignal): void {
    const links = Array.from(this.doc.querySelectorAll<HTMLAnchorElement>('[data-lightbox]'));
    if (!links.length) return;

    const box = this.doc.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Image viewer');
    box.innerHTML =
      '<img alt=""><button type="button" class="lightbox__close" aria-label="Close"><i class="bi bi-x-lg"></i></button>' +
      '<button type="button" class="lightbox__prev" aria-label="Previous image"><i class="bi bi-chevron-left"></i></button>' +
      '<button type="button" class="lightbox__next" aria-label="Next image"><i class="bi bi-chevron-right"></i></button>' +
      '<div class="lightbox__count"></div>';
    this.doc.body.appendChild(box);
    this.lightboxEl = box;

    const img = box.querySelector('img')!;
    const count = box.querySelector<HTMLElement>('.lightbox__count')!;
    const prevBtn = box.querySelector<HTMLButtonElement>('.lightbox__prev')!;
    const nextBtn = box.querySelector<HTMLButtonElement>('.lightbox__next')!;
    const closeBtn = box.querySelector<HTMLButtonElement>('.lightbox__close')!;

    let list: HTMLAnchorElement[] = [];
    let index = 0;
    let opener: HTMLAnchorElement | null = null;

    const render = () => {
      const a = list[index];
      if (!a) return;
      img.src = a.getAttribute('href') ?? '';
      img.alt = a.querySelector('img')?.getAttribute('alt') ?? '';
      count.textContent = `${index + 1} / ${list.length}`;
      prevBtn.hidden = list.length < 2;
      nextBtn.hidden = list.length < 2;
    };

    const openBox = (a: HTMLAnchorElement) => {
      const group = a.getAttribute('data-lightbox') ?? '';
      list = Array.from(this.doc.querySelectorAll<HTMLAnchorElement>(`[data-lightbox="${group}"]`));
      index = Math.max(0, list.indexOf(a));
      opener = a;
      render();
      box.classList.add('is-open');
      closeBtn.focus();
    };

    const closeBox = () => {
      box.classList.remove('is-open');
      opener?.focus();
    };
    const go = (d: number) => {
      if (!list.length) return;
      index = (index + d + list.length) % list.length;
      render();
    };

    links.forEach((a) => {
      a.addEventListener(
        'click',
        (e) => {
          e.preventDefault();
          openBox(a);
        },
        { signal }
      );
    });
    closeBtn.addEventListener('click', closeBox, { signal });
    prevBtn.addEventListener('click', () => go(-1), { signal });
    nextBtn.addEventListener('click', () => go(1), { signal });
    box.addEventListener('click', (e) => { if (e.target === box) closeBox(); }, { signal });
    this.doc.addEventListener(
      'keydown',
      (e) => {
        if (!box.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeBox();
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      },
      { signal }
    );
  }

  private initForms(signal: AbortSignal): void {
    this.doc.querySelectorAll<HTMLFormElement>('form[data-demo-form]').forEach((form) => {
      form.setAttribute('novalidate', '');
      form.addEventListener(
        'submit',
        async (e) => {
          e.preventDefault();
          form.classList.add('was-validated');
          if (!form.checkValidity()) {
            form.querySelector<HTMLElement>(':invalid')?.focus();
            return;
          }

          const btn = form.querySelector<HTMLButtonElement>('[type="submit"]');
          if (btn?.classList.contains('is-loading')) return;
          if (btn) {
            btn.classList.add('is-loading');
            btn.setAttribute('aria-busy', 'true');
            btn.disabled = true;
          }

          // Collect form fields and send to Supabase when configured
          const fields: Record<string, string> = {};
          const inputs = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select'));
          inputs.forEach((inp, idx) => {
            if (inp.type === 'checkbox' || inp.type === 'radio') {
              if ((inp as HTMLInputElement).checked) fields[inp.name || inp.id || `field_${idx}`] = inp.value || 'true';
            } else if (inp.value) {
              fields[inp.name || inp.id || inp.type || `field_${idx}`] = inp.value;
            }
          });

          const emailInput = form.querySelector<HTMLInputElement>('input[type="email"]');
          const email = emailInput?.value?.trim() ?? '';
          const messageInput = form.querySelector<HTMLTextAreaElement>('textarea');

          let errorMsg: string | null = null;
          if (this.supabase.isConfigured() && email) {
            const isNewsletterOnly = !messageInput && inputs.filter((i) => i.type !== 'hidden' && i.type !== 'submit').length <= 2;
            const res = isNewsletterOnly
              ? await this.supabase.subscribeNewsletter(email)
              : await this.supabase.submitContactMessage({
                  email,
                  name: fields['name'] || fields['c-name'] || fields['first-name'] || undefined,
                  subject: fields['subject'] || fields['c-subject'] || undefined,
                  message: messageInput?.value || undefined,
                  metadata: fields,
                });
            if (!res.ok) {
              errorMsg = res.error ?? 'Error al guardar en Supabase.';
            }
          } else {
            await new Promise((resolve) => setTimeout(resolve, 450));
          }

          if (btn) {
            btn.classList.remove('is-loading');
            btn.removeAttribute('aria-busy');
            btn.disabled = false;
          }

          const alertEl = form.querySelector<HTMLElement>('.form-alert');
          if (alertEl) {
            alertEl.classList.toggle('form-alert--error', Boolean(errorMsg));
            if (errorMsg) {
              alertEl.innerHTML = `<i class="bi bi-exclamation-triangle"></i> ${errorMsg}`;
            }
            alertEl.classList.add('is-visible');
            setTimeout(() => alertEl.classList.remove('is-visible'), 6000);
          }

          if (!errorMsg) {
            form.reset();
            form.classList.remove('was-validated');
          }
        },
        { signal }
      );
    });

    // SPA navigation for internal GET/checkout forms (e.g. action="/shop", action="/order-received", action="/search-results")
    this.doc.querySelectorAll<HTMLFormElement>('form[action^="/"]').forEach((form) => {
      if (form.hasAttribute('data-demo-form') || form.hasAttribute('data-cart-form')) return;
      form.addEventListener(
        'submit',
        (e) => {
          e.preventDefault();
          if (form.hasAttribute('data-checkout-form') && !form.checkValidity()) {
            form.classList.add('was-validated');
            form.querySelector<HTMLElement>(':invalid')?.focus();
            return;
          }
          const actionPath = form.getAttribute('action') || '/';
          const searchInput = form.querySelector<HTMLInputElement>('input[type="search"], input[name="s"]');
          const q = searchInput?.value?.trim();
          void this.router.navigate([actionPath], {
            queryParams: q ? { s: q } : {},
          });
        },
        { signal }
      );
    });
  }

  private initFullMenu(signal: AbortSignal): void {
    const fullmenu = this.doc.querySelector<HTMLElement>('.fullmenu');
    if (!fullmenu) return;
    const opener = this.doc.querySelector<HTMLElement>('[data-fullmenu-open]');

    const openMenu = () => {
      fullmenu.removeAttribute('inert');
      fullmenu.classList.add('is-open');
      this.doc.body.classList.add('menu-open');
      opener?.setAttribute('aria-expanded', 'true');
      setTimeout(() => fullmenu.querySelector<HTMLElement>('[data-fullmenu-close]')?.focus(), 250);
    };
    const closeMenu = () => {
      fullmenu.classList.remove('is-open');
      fullmenu.setAttribute('inert', '');
      this.doc.body.classList.remove('menu-open');
      opener?.setAttribute('aria-expanded', 'false');
    };

    opener?.addEventListener('click', openMenu, { signal });
    fullmenu.querySelectorAll<HTMLElement>('[data-fullmenu-close], a').forEach((el) => {
      el.addEventListener('click', closeMenu, { signal });
    });
    this.doc.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && fullmenu.classList.contains('is-open')) closeMenu();
      },
      { signal }
    );
  }

  private initRotators(reduceMotion: boolean): void {
    if (reduceMotion) return;
    this.doc.querySelectorAll<HTMLElement>('[data-rotator]').forEach((el) => {
      const words = Array.from(el.children).filter((c): c is HTMLElement => c.tagName === 'SPAN');
      if (words.length < 2) return;
      let i = 0;
      const id = window.setInterval(() => {
        const current = words[i];
        i = (i + 1) % words.length;
        current.classList.remove('is-active');
        current.classList.add('is-leaving');
        words[i].classList.remove('is-leaving');
        words[i].classList.add('is-active');
        setTimeout(() => current.classList.remove('is-leaving'), 700);
      }, 2600);
      this.timers.push(id);
    });
  }

  private initVideos(win: Window, reduceMotion: boolean, signal: AbortSignal): void {
    const nav = win.navigator as Navigator & { connection?: { saveData?: boolean } };
    const saveData = Boolean(nav.connection?.saveData);

    this.doc.querySelectorAll<HTMLElement>('.video-hero').forEach((hero) => {
      const video = hero.querySelector<HTMLVideoElement>('video');
      const toggle = hero.querySelector<HTMLElement>('[data-video-toggle]');
      if (!video) return;

      const setState = (paused: boolean) => {
        toggle?.classList.toggle('is-paused', paused);
        toggle?.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
      };

      if (reduceMotion || saveData) {
        setState(true);
      } else {
        video.play().catch(() => setState(true));
      }

      toggle?.addEventListener(
        'click',
        () => {
          if (video.paused) {
            void video.play();
            setState(false);
          } else {
            video.pause();
            setState(true);
          }
        },
        { signal }
      );
    });

    this.doc.querySelectorAll<HTMLElement>('.video-modal').forEach((modal) => {
      const video = modal.querySelector<HTMLVideoElement>('video');
      if (!video) return;
      modal.addEventListener('shown.bs.modal', () => void video.play(), { signal });
      modal.addEventListener(
        'hide.bs.modal',
        () => {
          video.pause();
          video.currentTime = 0;
        },
        { signal }
      );
    });
  }

  private initShopAndUtilities(win: Window, reduceMotion: boolean, signal: AbortSignal): void {
    const money = (n: number) => `$${n.toFixed(2)}`;
    const parsePrice = (text: string | null | undefined): number => {
      const all = String(text ?? '')
        .replace(/,/g, '')
        .match(/\d+(\.\d+)?/g);
      return all ? parseFloat(all[all.length - 1]) : 0;
    };

    // Quantity +/-
    this.doc.addEventListener(
      'click',
      (e) => {
        const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-qty-minus], [data-qty-plus]');
        if (!btn) return;
        const input = btn.closest('[data-qty]')?.querySelector<HTMLInputElement>('input');
        if (!input) return;
        const min = parseInt(input.getAttribute('min') ?? '1', 10) || 1;
        const max = parseInt(input.getAttribute('max') ?? '99', 10) || 99;
        const delta = btn.hasAttribute('data-qty-plus') ? 1 : -1;
        input.value = String(Math.min(max, Math.max(min, (parseInt(input.value, 10) || min) + delta)));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      },
      { signal }
    );

    // Add to cart + mini cart
    const toastEl = this.doc.getElementById('cartToast');
    const cartIcon = this.doc.querySelector<HTMLElement>('.shop-icon--cart');
    const miniList = this.doc.querySelector<HTMLElement>('.mini-cart__list');
    const totalEl = this.doc.querySelector<HTMLElement>('.shop-icon__total');
    let cartTotal = parsePrice(totalEl?.textContent);

    const refreshMiniCount = () => {
      if (!miniList) return;
      const lines = miniList.querySelectorAll(':scope > .mini-item').length;
      const labelSpan = this.doc.querySelector('#miniCartLabel span');
      if (labelSpan) labelSpan.textContent = `(${lines})`;
      const emptyEl = this.doc.querySelector<HTMLElement>('.mini-cart__empty');
      if (emptyEl) emptyEl.hidden = lines > 0;
      miniList.hidden = lines === 0;
      this.doc.querySelectorAll<HTMLElement>('.mini-cart__foot, .free-ship').forEach((el) => {
        el.style.display = lines > 0 ? '' : 'none';
      });
    };

    const flyToCart = (img: HTMLImageElement | null, done: () => void) => {
      if (reduceMotion || !img || !cartIcon) {
        done();
        return;
      }
      const from = img.getBoundingClientRect();
      const to = cartIcon.getBoundingClientRect();
      if (!from.width || from.bottom < 0 || from.top > win.innerHeight) {
        done();
        return;
      }
      const size = Math.min(from.width, from.height, 160);
      const x = from.left + (from.width - size) / 2;
      const y = from.top + (from.height - size) / 2;
      const fly = this.doc.createElement('div');
      fly.className = 'fly-to-cart';
      fly.setAttribute('aria-hidden', 'true');
      fly.style.left = `${x}px`;
      fly.style.top = `${y}px`;
      fly.style.width = `${size}px`;
      fly.style.height = `${size}px`;
      const flyImg = this.doc.createElement('img');
      flyImg.alt = '';
      flyImg.src = img.currentSrc || img.src;
      fly.appendChild(flyImg);
      this.doc.body.appendChild(fly);
      void fly.offsetWidth;
      fly.style.transform = `translate3d(${to.left + to.width / 2 - x - size / 2}px,0,0)`;
      flyImg.style.transform = `translate3d(0,${to.top + to.height / 2 - y - size / 2}px,0) scale(.15)`;
      flyImg.style.opacity = '0.4';
      setTimeout(() => {
        fly.remove();
        done();
      }, 700);
    };

    const addToCart = (btn: HTMLElement) => {
      if (btn.classList.contains('is-loading')) return;
      const name = btn.getAttribute('data-add-to-cart') || 'Item';
      const summary = btn.closest('.product-summary, .quick-view');
      let img: HTMLImageElement | null = null;
      let priceText = '';

      if (summary?.classList.contains('quick-view')) {
        img = summary.querySelector<HTMLImageElement>('[data-qv-img]');
        priceText = summary.querySelector('[data-qv-price] ins')?.textContent ?? '';
      } else if (summary) {
        img = this.doc.querySelector<HTMLImageElement>('.product-main .swiper-slide-active img, .product-grid-gallery img, .product-gallery img');
        priceText = summary.querySelector('.product-price ins')?.textContent ?? '';
      } else {
        const scope = btn.closest('.product-card, .deal-box, .bundle, tr, .card-s, .el-box');
        img = scope?.querySelector<HTMLImageElement>('img') ?? null;
        priceText = scope?.querySelector('.price ins, .product-price ins, td:nth-child(3), strong.text-primary')?.textContent ?? '';
      }
      const qtyInput = btn.closest('form')?.querySelector<HTMLInputElement>('[data-qty] input');
      const qty = parseInt(qtyInput?.value ?? '1', 10) || 1;
      const price = parsePrice(priceText);

      if (!btn.dataset['origLabel']) btn.dataset['origLabel'] = btn.innerHTML;
      btn.classList.remove('is-added');
      btn.classList.add('is-loading');
      btn.setAttribute('aria-busy', 'true');

      setTimeout(() => {
        btn.classList.remove('is-loading');
        btn.removeAttribute('aria-busy');
        btn.classList.add('is-added');
        btn.innerHTML = '<i class="bi bi-check-lg"></i> Added';
        setTimeout(() => {
          btn.classList.remove('is-added');
          if (btn.dataset['origLabel']) btn.innerHTML = btn.dataset['origLabel'];
        }, 1600);

        flyToCart(img, () => {
          this.doc.querySelectorAll<HTMLElement>('[data-cart-count]').forEach((c) => {
            c.textContent = String((parseInt(c.textContent ?? '0', 10) || 0) + qty);
            c.classList.remove('is-bump');
            void c.offsetWidth;
            c.classList.add('is-bump');
          });
          cartTotal += price * qty;
          if (totalEl) totalEl.textContent = money(cartTotal);
          if (miniList) {
            const li = this.doc.createElement('li');
            li.className = 'mini-item is-new';
            li.innerHTML =
              `<img width="80" height="80" alt="" src="${img ? img.currentSrc || img.src : ''}">` +
              `<div><span class="mini-item__name"></span><div class="mini-item__row"><span>${qty} &times; <strong>${money(price)}</strong></span>` +
              `<button type="button" class="link-remove" aria-label="Remove item"><i class="bi bi-trash3"></i></button></div></div>`;
            li.querySelector('.mini-item__name')!.textContent = name;
            miniList.appendChild(li);
            refreshMiniCount();
            const footStrong = this.doc.querySelector('.mini-cart__foot strong');
            if (footStrong) footStrong.textContent = money(cartTotal);
          }
          if (toastEl) {
            const txt = toastEl.querySelector('[data-toast-text]');
            if (txt) txt.textContent = `${name} added to your cart`;
            bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2500 }).show();
          }
        });
      }, 450);
    };

    this.doc.addEventListener(
      'click',
      (e) => {
        const target = e.target as HTMLElement | null;
        const addBtn = target?.closest<HTMLElement>('[data-add-to-cart]');
        if (addBtn && !addBtn.closest('[data-cart-form]')) {
          addToCart(addBtn);
          return;
        }
        const removeMini = target?.closest<HTMLElement>('.mini-cart__list .link-remove');
        if (removeMini) {
          const li = removeMini.closest<HTMLElement>('.mini-item');
          li?.classList.add('is-removing');
          setTimeout(() => {
            li?.remove();
            refreshMiniCount();
          }, 250);
          return;
        }
        const qvBtn = target?.closest<HTMLElement>('[data-quick-view]');
        if (qvBtn) {
          const qv = this.doc.getElementById('quickView');
          const card = qvBtn.closest('.product-card');
          if (!qv || !card) return;
          const name = card.querySelector('.product-card__name')?.textContent ?? '';
          const qvImg = qv.querySelector<HTMLImageElement>('[data-qv-img]');
          if (qvImg) {
            qvImg.src = card.querySelector('img')?.getAttribute('src') ?? '';
            qvImg.alt = name;
          }
          const setText = (sel: string, val: string) => {
            const el = qv.querySelector(sel);
            if (el) el.textContent = val;
          };
          setText('[data-qv-cat]', card.querySelector('.product-card__cat')?.textContent ?? '');
          setText('[data-qv-name]', name);
          setText('[data-qv-rating]', card.querySelector('.rating')?.textContent ?? '');
          setText('[data-qv-desc]', card.getAttribute('data-desc') ?? '');
          const qvPrice = qv.querySelector('[data-qv-price]');
          if (qvPrice) qvPrice.innerHTML = card.querySelector('.price')?.innerHTML ?? '';
          const qvLink = qv.querySelector<HTMLAnchorElement>('[data-qv-link]');
          if (qvLink) qvLink.href = card.querySelector<HTMLAnchorElement>('.product-card__name a')?.getAttribute('href') ?? '/product';
          const qvAdd = qv.querySelector<HTMLElement>('[data-qv-add]');
          if (qvAdd) {
            qvAdd.setAttribute('data-add-to-cart', name);
            delete qvAdd.dataset['origLabel'];
          }
          const qvQty = qv.querySelector<HTMLInputElement>('[data-qty] input');
          if (qvQty) qvQty.value = '1';
          bootstrap.Modal.getOrCreateInstance(qv).show();
        }
      },
      { signal }
    );

    this.doc.querySelectorAll<HTMLFormElement>('[data-cart-form]').forEach((form) => {
      form.addEventListener(
        'submit',
        (e) => {
          e.preventDefault();
          const btn = form.querySelector<HTMLElement>('[data-add-to-cart]');
          if (btn) addToCart(btn);
        },
        { signal }
      );
    });

    // Sticky add to cart
    const sticky = this.doc.querySelector<HTMLElement>('[data-sticky-atc]');
    const mainBuy = this.doc.querySelector<HTMLElement>('[data-main-buy]');
    if (sticky && mainBuy && 'IntersectionObserver' in win) {
      const stickyIo = new IntersectionObserver((entries) => {
        const entry = entries[0];
        const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        sticky.classList.toggle('is-visible', show);
        sticky.setAttribute('aria-hidden', show ? 'false' : 'true');
        this.doc.body.classList.toggle('has-sticky-atc', show);
        sticky.querySelectorAll('button').forEach((b) => b.setAttribute('tabindex', show ? '0' : '-1'));
      });
      stickyIo.observe(mainBuy);
      this.observers.push(stickyIo);
    }

    // Wishlist hearts
    this.doc.querySelectorAll<HTMLElement>('[data-wishlist]').forEach((btn) => {
      btn.addEventListener(
        'click',
        () => {
          const on = !btn.classList.contains('is-active');
          btn.classList.toggle('is-active', on);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          this.doc.querySelectorAll<HTMLElement>('[data-wishlist-count]').forEach((c) => {
            c.textContent = String(Math.max(0, (parseInt(c.textContent ?? '0', 10) || 0) + (on ? 1 : -1)));
          });
        },
        { signal }
      );
    });

    // Price range filter
    this.doc.querySelectorAll<HTMLInputElement>('[data-price-range]').forEach((range) => {
      range.addEventListener(
        'input',
        () => {
          const out = range.parentElement?.querySelector('[data-price-output]');
          if (out) out.textContent = `$${range.value}`;
        },
        { signal }
      );
    });

    // Variant selector
    this.doc.querySelectorAll<HTMLInputElement>('.variant-group input').forEach((inp) => {
      inp.addEventListener(
        'change',
        () => {
          const label = inp.closest('.variant-group')?.querySelector('[data-variant-label]');
          if (label) label.textContent = inp.value;
          const price = inp.getAttribute('data-price');
          if (price) {
            this.doc.querySelectorAll('[data-variant-price]').forEach((el) => (el.textContent = price));
          }
        },
        { signal }
      );
    });

    // Cart page totals
    this.doc.querySelectorAll<HTMLElement>('[data-cart]').forEach((cart) => {
      const recalc = () => {
        let sum = 0;
        cart.querySelectorAll<HTMLElement>('[data-cart-row][data-price]').forEach((row) => {
          const price = parseFloat(row.getAttribute('data-price') ?? '0') || 0;
          const qty = parseInt(row.querySelector<HTMLInputElement>('input')?.value ?? '1', 10) || 1;
          const line = price * qty;
          sum += line;
          const rowTotal = row.querySelector('[data-row-total]');
          if (rowTotal) rowTotal.textContent = money(line);
        });
        this.doc.querySelectorAll('[data-cart-subtotal], [data-cart-total]').forEach((el) => (el.textContent = money(sum)));
      };
      cart.addEventListener('change', recalc, { signal });
      cart.querySelectorAll<HTMLElement>('[data-cart-remove]').forEach((btn) => {
        btn.addEventListener(
          'click',
          () => {
            const row = btn.closest<HTMLElement>('[data-cart-row]');
            row?.classList.add('is-removing');
            setTimeout(() => {
              row?.remove();
              recalc();
            }, 300);
          },
          { signal }
        );
      });
    });

    // Checkout payment methods
    this.doc.querySelectorAll<HTMLInputElement>('[data-pay-methods] .pay-method input').forEach((inp) => {
      inp.addEventListener(
        'change',
        () => {
          const method = inp.closest<HTMLElement>('.pay-method');
          const group = method?.closest('[data-pay-methods]');
          if (!method || !group) return;
          group.querySelectorAll<HTMLElement>('.pay-method').forEach((m) => {
            m.classList.remove('is-active');
            const detail = m.nextElementSibling as HTMLElement | null;
            if (detail?.hasAttribute('data-pay-detail')) detail.hidden = true;
          });
          method.classList.add('is-active');
          const nextDetail = method.nextElementSibling as HTMLElement | null;
          if (nextDetail?.hasAttribute('data-pay-detail')) nextDetail.hidden = false;
        },
        { signal }
      );
    });

    // Countdown timers
    this.doc.querySelectorAll<HTMLElement>('[data-countdown]').forEach((c) => {
      const value = c.getAttribute('data-countdown') ?? '';
      const rel = /^\+(\d+)d$/.exec(value);
      const end = rel ? Date.now() + Number(rel[1]) * 864e5 - 1 : new Date(value).getTime();
      const pad = (n: number) => `0${n}`.slice(-2);
      const tick = () => {
        const t = Math.max(0, end - Date.now());
        const set = (attr: string, val: string) => {
          const el = c.querySelector(`[${attr}]`);
          if (el) el.textContent = val;
        };
        set('data-days', pad(Math.floor(t / 864e5)));
        set('data-hours', pad(Math.floor(t / 36e5) % 24));
        set('data-mins', pad(Math.floor(t / 6e4) % 60));
        set('data-secs', pad(Math.floor(t / 1e3) % 60));
      };
      tick();
      this.timers.push(window.setInterval(tick, 1000));
    });

    // Price estimate (pricing-2)
    this.doc.querySelectorAll<HTMLElement>('[data-estimate]').forEach((form) => {
      const update = () => {
        let sum = 0;
        form.querySelectorAll<HTMLInputElement>('[data-cost]:checked').forEach((cb) => {
          sum += parseFloat(cb.getAttribute('data-cost') ?? '0') || 0;
        });
        const out = form.querySelector('[data-estimate-total]');
        if (out) out.textContent = `$${sum.toLocaleString('en-US')}`;
      };
      form.addEventListener('change', update, { signal });
      update();
    });

    // Dismissible parent alerts
    this.doc.querySelectorAll<HTMLElement>('[data-dismiss-parent]').forEach((btn) => {
      btn.addEventListener('click', () => btn.parentElement?.remove(), { signal });
    });
  }

  private initNavigationAndTooltips(win: Window, signal: AbortSignal): void {
    // Tooltips
    this.doc.querySelectorAll<HTMLElement>('[data-bs-toggle="tooltip"]').forEach((el) => {
      this.tooltips.push(new bootstrap.Tooltip(el));
    });

    // Desktop hover dropdown cleanup
    const mainNav = this.doc.querySelector<HTMLElement>('.main-nav');
    if (mainNav && typeof win.matchMedia === 'function') {
      const fineHover = win.matchMedia('(min-width: 992px) and (hover: hover) and (pointer: fine)');
      mainNav.querySelectorAll<HTMLElement>(':scope > .nav-item').forEach((item) => {
        item.addEventListener(
          'mouseenter',
          () => {
            if (!fineHover.matches) return;
            mainNav.querySelectorAll<HTMLElement>(':scope > .dropdown > .dropdown-toggle.show').forEach((toggle) => {
              if (toggle.parentElement !== item) {
                bootstrap.Dropdown.getOrCreateInstance(toggle).hide();
              }
            });
          },
          { signal }
        );
      });
    }

    // Current year
    const year = String(new Date().getFullYear());
    this.doc.querySelectorAll<HTMLElement>('[data-year]').forEach((el) => {
      el.textContent = year;
    });
  }
}

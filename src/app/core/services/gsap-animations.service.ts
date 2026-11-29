import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import gsap from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

/**
 * Pure TypeScript / Angular GSAP 3 animation service (ported from Simply's gsap-animations.js without jQuery).
 * Uses gsap.context() + AbortController so every Angular route navigation cleanly reverts triggers,
 * timelines, SplitText instances, and pointer listeners.
 */
@Injectable({ providedIn: 'root' })
export class GsapAnimationsService {
  private readonly doc = inject(DOCUMENT);
  private registered = false;
  private ctx: gsap.Context | null = null;
  private abortController: AbortController | null = null;
  private scrollEndHandler: (() => void) | null = null;
  private customCursorEl: HTMLElement | null = null;
  private progressEl: HTMLElement | null = null;

  shouldUseGsap(): boolean {
    const win = this.doc.defaultView;
    if (!win || typeof win.matchMedia !== 'function') return false;
    const reduceMotion = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = win.navigator as Navigator & { connection?: { saveData?: boolean } };
    const lowEnd = (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) || Boolean(nav.connection?.saveData);
    const mode = this.doc.documentElement.getAttribute('data-animation');
    return mode === 'gsap' && !reduceMotion && !lowEnd;
  }

  destroy(): void {
    if (this.scrollEndHandler) {
      ScrollTrigger.removeEventListener('scrollEnd', this.scrollEndHandler);
      this.scrollEndHandler = null;
    }
    this.abortController?.abort();
    this.abortController = null;

    this.ctx?.revert();
    this.ctx = null;

    this.customCursorEl?.remove();
    this.customCursorEl = null;

    this.progressEl?.remove();
    this.progressEl = null;

    this.doc.documentElement.classList.remove('gsap-on', 'gsap-ready');
  }

  initPage(container?: HTMLElement): void {
    this.destroy();
    const win = this.doc.defaultView;
    if (!win || !this.shouldUseGsap()) return;

    if (!this.registered) {
      gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);
      ScrollTrigger.config({ ignoreMobileResize: true });
      this.registered = true;
    }

    const root = this.doc.documentElement;
    const scopeEl = container ?? this.doc.body;
    const finePointer = win.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const EASE = 'expo.out';

    root.classList.add('gsap-on', 'gsap-ready');
    this.abortController = new AbortController();
    const { signal } = this.abortController;

    const q = <T extends Element = HTMLElement>(sel: string, base: ParentNode = scopeEl): T[] =>
      Array.from(base.querySelectorAll<T>(sel));

    const inFirstScreen = (el: Element): boolean => el.getBoundingClientRect().top < win.innerHeight * 0.9;
    const trigger = (el: Element, start = 'top 85%'): ScrollTrigger.Vars | undefined =>
      inFirstScreen(el) ? undefined : { trigger: el, start, once: true };
    const takeOver = (el: Element): void => {
      el.classList.remove('reveal');
      el.classList.add('gsap-done');
      gsap.set(el, { opacity: 1 });
    };

    const revealOf = (sel: string): HTMLElement[] => {
      const seen = new Set<HTMLElement>();
      const out: HTMLElement[] = [];
      for (const el of q(sel)) {
        const rev = el.closest<HTMLElement>('.reveal');
        if (rev && !seen.has(rev) && !rev.classList.contains('gsap-done')) {
          seen.add(rev);
          out.push(rev);
        }
      }
      return out;
    };

    this.ctx = gsap.context(() => {
      // 1. Header intro
      const headerItems = q('.site-header .navbar > .container > *, .shop-mainbar .container > *', this.doc);
      if (headerItems.length) {
        gsap.from(headerItems, {
          y: -24,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.06,
          delay: 0.05,
          clearProps: 'transform,opacity',
        });
      }

      // 2. Big titles: letters rise in 3D
      q(
        '.hero-title, .page-hero h1, .video-hero__title, .statement-hero__title, .splash__title, .error-dark__title, .contact-hero__title, .contact-split__title, .cta-title, .footer-cta h2, .post-header h1, .product-title'
      ).forEach((el) => {
        takeOver(el);
        try {
          const split = SplitText.create(el, { type: 'words,chars', mask: 'words', ignore: '.text-rotator, svg' });
          gsap.from(split.chars, {
            yPercent: 115,
            rotateX: -70,
            opacity: 0,
            transformOrigin: '50% 100%',
            duration: 1.1,
            ease: EASE,
            stagger: 0.022,
            delay: inFirstScreen(el) ? 0.2 : 0,
            scrollTrigger: trigger(el),
            onComplete: () => split.revert(),
          });
        } catch {
          gsap.from(el, { y: 30, opacity: 0, duration: 0.8, ease: EASE, clearProps: 'transform,opacity' });
        }
      });

      // 3. Section titles: lines slide up from a mask
      q(
        '.section-title, .feature-panel__title, .work-row h3, .service-row h3, .service-item h2, .related-title, .el-head h2, .widget-title'
      )
        .filter((el) => !el.classList.contains('gsap-done'))
        .forEach((el) => {
          takeOver(el);
          try {
            const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
            gsap.from(split.lines, {
              yPercent: 105,
              duration: 1,
              ease: EASE,
              stagger: 0.1,
              scrollTrigger: trigger(el, 'top 88%'),
              onComplete: () => split.revert(),
            });
          } catch {
            gsap.from(el, { y: 24, opacity: 0, duration: 0.8, ease: EASE, scrollTrigger: trigger(el, 'top 88%') });
          }
        });

      // 4. Eyebrow labels: scrambled text
      q('.eyebrow').forEach((el) => {
        const text = (el.textContent ?? '').trim();
        if (!text || el.children.length > 0) return;
        takeOver(el);
        const st = trigger(el, 'top 92%');
        gsap.from(el, { opacity: 0, x: -20, duration: 0.6, ease: 'power2.out', scrollTrigger: st, clearProps: 'transform' });
        gsap.to(el, {
          duration: 1.2,
          scrambleText: { text, chars: 'upperCase', speed: 0.6, revealDelay: 0.2 },
          scrollTrigger: st ? { trigger: el, start: 'top 92%', once: true } : undefined,
        });
      });

      // 5. Card groups
      const cardGroup = (els: HTMLElement[], from: gsap.TweenVars, extra: gsap.TweenVars = {}): void => {
        if (!els.length) return;
        els.forEach(takeOver);
        gsap.set(els, { opacity: 0 });
        ScrollTrigger.batch(els, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { opacity: 0, ...from },
              {
                opacity: 1,
                x: 0,
                y: 0,
                rotationX: 0,
                rotation: 0,
                scale: 1,
                duration: 1.1,
                ease: 'power4.out',
                stagger: 0.1,
                overwrite: true,
                clearProps: 'transform',
                ...extra,
              }
            );
          },
        });
      };

      cardGroup(
        revealOf(
          '.bento-card, .service-card, .feature-card, .post-card, .contact-card, .el-card, .topic-card, .dept-card, .price-card--plain, .job, .office-card'
        ),
        { y: 90, rotationX: 22, transformPerspective: 1000, transformOrigin: '50% 100%' }
      );
      cardGroup(
        revealOf('.testi-card, .mini-testi, .testi-card--sm'),
        { y: 70, rotation: (i: number) => (i % 2 ? 3 : -3) },
        { ease: 'back.out(1.4)' }
      );
      cardGroup(revealOf('.accordion-item'), { x: -50 }, { stagger: 0.07, duration: 0.9 });

      // Shop grid
      const productCols = revealOf('.product-card');
      if (productCols.length) {
        productCols.forEach(takeOver);
        gsap.set(productCols, { opacity: 0 });
        ScrollTrigger.batch(productCols, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { opacity: 0, y: 60, scale: 0.94 },
              { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power4.out', stagger: 0.08, overwrite: true, clearProps: 'transform' }
            );
            const imgs = batch.flatMap((b) => Array.from(b.querySelectorAll('.product-card__media img')));
            if (imgs.length) {
              gsap.fromTo(imgs, { scale: 1.25 }, { scale: 1, duration: 1.4, ease: EASE, stagger: 0.08, clearProps: 'transform' });
            }
          },
        });
      }

      // Gallery and project tiles
      const tileCols = revealOf('.gallery-item, .work');
      if (tileCols.length) {
        tileCols.forEach(takeOver);
        gsap.set(tileCols, { clipPath: 'inset(100% 0% 0% 0%)' });
        ScrollTrigger.batch(tileCols, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut', stagger: 0.1, clearProps: 'clipPath' }
            );
          },
        });
      }

      // Remaining .reveal elements
      const remainingReveals = q('.reveal:not(.gsap-done)');
      if (remainingReveals.length) {
        ScrollTrigger.batch(remainingReveals, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              {
                opacity: 0,
                x: (_i: number, el: Element) =>
                  el.classList.contains('reveal--left') ? -70 : el.classList.contains('reveal--right') ? 70 : 0,
                y: (_i: number, el: Element) =>
                  el.classList.contains('reveal--left') || el.classList.contains('reveal--right') ? 0 : 60,
                scale: (_i: number, el: Element) => (el.classList.contains('reveal--zoom') ? 0.88 : 0.97),
              },
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration: 1.1,
                ease: 'power4.out',
                stagger: 0.09,
                overwrite: true,
                clearProps: 'transform',
              }
            );
          },
        });
      }

      // Images wipe + zoom
      q(
        '.hero-visual__main, .about-visual__img, .hero-2__img, .about-hero__media, .project-hero-img, .feature-panel__img, .deal-img, .member-photo, .post-cover, .work-row__img, .store-collage__main, .about-collage img, .mosaic img, .office-card__img'
      ).forEach((el) => {
        const radius = win.getComputedStyle(el).borderRadius || '0px';
        const st = trigger(el);
        gsap.fromTo(
          el,
          { clipPath: `inset(14% 10% 14% 10% round ${radius})` },
          { clipPath: `inset(0% 0% 0% 0% round ${radius})`, duration: 1.4, ease: EASE, scrollTrigger: st, clearProps: 'clipPath' }
        );
        const img = el.tagName === 'IMG' ? null : el.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.3 },
            { scale: 1, duration: 1.7, ease: EASE, scrollTrigger: st ? { trigger: el, start: 'top 85%', once: true } : undefined, clearProps: 'transform' }
          );
        }
      });

      q('.team-card__img').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0% round 32px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: trigger(el, 'top 90%'), clearProps: 'clipPath' }
        );
      });

      // Parallax images & showreel
      q('.work__img img, .post-card__img img, .case-card img, .promo-banner img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement ?? img, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
      });

      q('.showreel__frame, .video-box').forEach((el) => {
        gsap.fromTo(el, { scale: 0.86 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: true } });
      });

      // Text fill on scroll
      q('[data-text-fill], .section-statement')
        .filter((el) => !el.classList.contains('section-title'))
        .forEach((el) => {
          takeOver(el);
          try {
            const split = SplitText.create(el, { type: 'words' });
            gsap.fromTo(
              split.words,
              { opacity: 0.15 },
              { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } }
            );
          } catch {
            // noop
          }
        });

      // Marquee velocity skew
      const marqueeGroups = q('.marquee__group');
      if (marqueeGroups.length) {
        const skewTo = gsap.quickTo(marqueeGroups, 'skewX', { duration: 0.4, ease: 'power3' });
        let lastDir = 1;
        ScrollTrigger.create({
          onUpdate: (self) => {
            skewTo(gsap.utils.clamp(-12, 12, self.getVelocity() / -300));
            if (self.direction !== lastDir) {
              lastDir = self.direction;
              q('.marquee__track').forEach((t) => {
                t.style.animationDirection = lastDir === -1 ? 'reverse' : 'normal';
              });
            }
          },
        });
      }

      // Process steps pinned scrub
      const mm = gsap.matchMedia();
      q('.steps').forEach((steps) => {
        const items = Array.from(steps.children).filter((c): c is HTMLElement => c.classList.contains('step'));
        const fill = steps.querySelector<HTMLElement>('.steps__fill');
        const n = items.length;
        if (!n || !fill) return;
        let current = -1;
        const setActive = (progress: number) => {
          const idx = Math.floor(progress * (n - 1) + 0.03);
          if (idx === current) return;
          current = idx;
          items.forEach((item, i) => item.classList.toggle('is-active', i <= idx));
        };

        mm.add('(min-width: 992px)', () => {
          const section = steps.closest('section') ?? steps;
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'center center',
              end: `+=${Math.round(win.innerHeight * 0.9)}`,
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
              onUpdate: (self) => setActive(self.progress),
            },
          });
          tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 }, 0);
          items.forEach((item, i) => {
            const parts = Array.from(item.querySelectorAll('h3, p'));
            tl.fromTo(parts, { y: 24, opacity: 0.35 }, { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out' }, n > 1 ? (i / (n - 1)) * 0.95 : 0);
          });
          return () => {
            current = -1;
            items.forEach((it) => it.classList.remove('is-active'));
          };
        });

        mm.add('(max-width: 991.98px)', () => {
          items.forEach((item) => {
            ScrollTrigger.create({
              trigger: item,
              start: 'top 75%',
              onEnter: () => item.classList.add('is-active'),
              onLeaveBack: () => item.classList.remove('is-active'),
            });
          });
        });
      });

      // Timeline
      q('.timeline').forEach((timeline) => {
        if (!timeline.querySelector('.timeline__fill')) {
          const line = this.doc.createElement('span');
          line.className = 'timeline__fill';
          line.setAttribute('aria-hidden', 'true');
          timeline.appendChild(line);
        }
        const line = timeline.querySelector<HTMLElement>('.timeline__fill');
        if (line) {
          gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: timeline, start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } });
        }
        Array.from(timeline.children)
          .filter((c): c is HTMLElement => c.classList.contains('timeline-item'))
          .forEach((item) => {
            ScrollTrigger.create({
              trigger: item,
              start: 'top 65%',
              onEnter: () => item.classList.add('is-active'),
              onLeaveBack: () => item.classList.remove('is-active'),
            });
          });
      });

      // Pricing cards, stats, logos
      q('.price-card, .package').forEach((el, i) => {
        if (el.parentElement) takeOver(el.parentElement);
        gsap.from(el, {
          rotationY: i % 3 === 1 ? 0 : i % 3 === 0 ? -35 : 35,
          rotationX: 12,
          y: 80,
          opacity: 0,
          transformPerspective: 1200,
          duration: 1.3,
          ease: EASE,
          delay: (i % 3) * 0.12,
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      q('.stats').forEach((el) => {
        const stats = q('.stat', el);
        if (stats.length) {
          gsap.from(stats, { y: 50, scale: 0.8, opacity: 0, duration: 1, ease: 'back.out(1.6)', stagger: 0.12, clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
        }
      });

      q('.logo-strip, .logo-grid, .rating-strip').forEach((el) => {
        const items = q('.client-logo, .rating-strip > div', el);
        if (items.length) {
          gsap.from(items, { y: 30, opacity: 0, rotation: -6, duration: 0.9, ease: 'back.out(2)', stagger: 0.07, clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
        }
      });

      // Footer parallax & word rise
      q('.site-footer > .container', this.doc).forEach((el) => {
        gsap.from(el, {
          yPercent: 14,
          opacity: 0.5,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'top 40%', scrub: true },
        });
      });

      q('.footer-word', this.doc).forEach((el) => {
        try {
          const split = SplitText.create(el, { type: 'chars', mask: 'chars' });
          gsap.from(split.chars, { yPercent: 100, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom 85%', scrub: true } });
        } catch {
          // noop
        }
      });

      // Hero scroll-out & collage parallax
      q('.hero, .hero-2, .video-hero, .page-hero, .store-hero, .statement-hero').forEach((hero) => {
        const containerEl = hero.querySelector(':scope > .container');
        if (containerEl) {
          gsap.to(containerEl, { y: -90, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
        }
        const media = hero.querySelector('.video-hero__media');
        if (media) {
          gsap.to(media, { scale: 1.15, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
        }
      });

      q('.hero-collage__item').forEach((item, i) => {
        gsap.to(item, {
          yPercent: [-6, -14, -22][i] ?? -10,
          ease: 'none',
          scrollTrigger: { trigger: '.hero-collage', start: 'top 60%', end: 'bottom top', scrub: true },
        });
      });

      // Hand-drawn underline SVG path
      q<SVGPathElement>('.hl svg path').forEach((path) => {
        const len = path.getTotalLength ? Math.ceil(path.getTotalLength()) + 2 : 400;
        gsap.set(path, { animation: 'none', strokeDasharray: len, strokeDashoffset: len });
        const title = path.closest('h1, h2') ?? path;
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1,
          ease: 'power3.inOut',
          delay: inFirstScreen(title) ? 1.1 : 0.5,
          scrollTrigger: trigger(title),
        });
      });

      // CTA box grow
      q('.cta-box').forEach((el) => {
        takeOver(el);
        gsap.fromTo(el, { scale: 0.86, y: 60 }, { scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center 60%', scrub: 0.6 } });
      });

      // Tiles velocity lean
      const tiles = q('.work__img, .gallery-item');
      if (tiles.length) {
        const leanTo = gsap.quickTo(tiles, 'skewY', { duration: 0.5, ease: 'power3' });
        ScrollTrigger.create({
          onUpdate: (self) => leanTo(gsap.utils.clamp(-3, 3, self.getVelocity() / -600)),
        });
      }

      // Scroll progress bar
      if (!this.doc.querySelector('.reading-progress')) {
        const bar = this.doc.createElement('div');
        bar.className = 'gsap-progress';
        bar.setAttribute('aria-hidden', 'true');
        this.doc.body.appendChild(bar);
        this.progressEl = bar;
        gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
      }

      // Pointer effects on desktop mice
      if (finePointer) {
        // Magnetic buttons
        q('.btn-lg, .ring-btn, .footer-round-btn, .showreel .play-btn, .burger-btn, .slider-btn, .icon-btn--lg, .to-top', this.doc).forEach((el) => {
          const strength = el.classList.contains('ring-btn') || el.classList.contains('footer-round-btn') ? 0.45 : 0.3;
          const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
          const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
          el.addEventListener(
            'mousemove',
            (e) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - r.left - r.width / 2) * strength);
              yTo((e.clientY - r.top - r.height / 2) * strength);
            },
            { signal }
          );
          el.addEventListener('mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }), { signal });
        });

        // 3D tilt on cards
        q('.bento-card, .service-card, .feature-card, .team-card__img, .el-card, .topic-card, .dept-card, .contact-card').forEach((card) => {
          const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3' });
          const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3' });
          card.addEventListener('mouseenter', () => gsap.set(card, { transformPerspective: 900 }), { signal });
          card.addEventListener(
            'mousemove',
            (e) => {
              const r = card.getBoundingClientRect();
              ry(((e.clientX - r.left) / r.width - 0.5) * 10);
              rx(((e.clientY - r.top) / r.height - 0.5) * -10);
            },
            { signal }
          );
          card.addEventListener(
            'mouseleave',
            () => {
              rx(0);
              ry(0);
            },
            { signal }
          );
        });

        // Hero pointer depth parallax
        q('.hero, .hero-2, .store-hero').forEach((hero) => {
          const movers = q('.hero-visual__main, .hero-visual__sub, .store-collage__main, .store-collage__a, .store-collage__b, .hero-2__img', hero).map(
            (el, i) => {
              const depth = el.matches('.hero-visual__sub, .store-collage__a, .store-collage__b') ? 26 : 14;
              return {
                x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
                y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
                d: depth * (i % 2 ? -1 : 1),
              };
            }
          );
          if (!movers.length) return;
          hero.addEventListener(
            'mousemove',
            (e) => {
              const px = e.clientX / win.innerWidth - 0.5;
              const py = e.clientY / win.innerHeight - 0.5;
              movers.forEach((m) => {
                m.x(px * m.d);
                m.y(py * m.d);
              });
            },
            { signal }
          );
          hero.addEventListener(
            'mouseleave',
            () => {
              movers.forEach((m) => {
                m.x(0);
                m.y(0);
              });
            },
            { signal }
          );
        });

        // Hover preview images follow cursor
        q('.award, .service-item').forEach((row) => {
          const img = row.querySelector('img');
          if (!img) return;
          const xTo = gsap.quickTo(img, 'x', { duration: 0.6, ease: 'power3' });
          const yTo = gsap.quickTo(img, 'y', { duration: 0.6, ease: 'power3' });
          row.addEventListener(
            'mousemove',
            (e) => {
              const r = row.getBoundingClientRect();
              xTo((e.clientX - r.left - r.width * 0.7) * 0.35);
              yTo((e.clientY - r.top - r.height / 2) * 0.6);
            },
            { signal }
          );
        });
      }
    }, scopeEl);

    // Safety net after fast jumps
    this.scrollEndHandler = () => {
      const limit = win.innerHeight;
      q('.reveal:not(.gsap-done)').forEach((el) => {
        if (el.getBoundingClientRect().top < limit && parseFloat(win.getComputedStyle(el).opacity) < 0.05) {
          gsap.to(el, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.6, ease: 'power2.out', clearProps: 'transform' });
        }
      });
      q('.gsap-done').forEach((el) => {
        if (el.getBoundingClientRect().top >= limit) return;
        const cs = win.getComputedStyle(el);
        if (parseFloat(cs.opacity) < 0.05) {
          gsap.to(el, { opacity: 1, y: 0, x: 0, rotationX: 0, rotation: 0, scale: 1, duration: 0.6, clearProps: 'transform' });
        }
        if (cs.clipPath && cs.clipPath.includes('100%')) {
          gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, clearProps: 'clipPath' });
        }
      });
    };
    ScrollTrigger.addEventListener('scrollEnd', this.scrollEndHandler);

    if (this.doc.fonts?.ready) {
      this.doc.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    setTimeout(() => ScrollTrigger.refresh(), 150);
  }

  refresh(): void {
    if (this.registered) {
      ScrollTrigger.refresh();
    }
  }
}

/*!
 * Simply - gsap-animations.js
 * The "GSAP" animation style. Loaded by main.js only when <html data-animation="gsap"> is set,
 * the visitor has not asked for reduced motion and the device is not a very low-end one.
 * Needs gsap, ScrollTrigger, SplitText and ScrambleTextPlugin (all in assets/vendor/gsap/).
 *
 * Performance rules used in this file:
 * - only transform and opacity are animated on scroll (no blur, no CSS variables)
 * - split text is reverted to plain text when its animation has finished
 * - pointer effects run on desktop mice only and use gsap.quickTo
 * - blurred background blobs are never moved by scroll
 *
 *  1. Header intro
 *  2. Big titles: letters rise in 3D
 *  3. Section titles: lines slide up from a mask
 *  4. Eyebrow labels: scrambled text
 *  5. Reveal elements: staggered batches
 *  6. Images: clip-path wipe + zoom out, team photo curtain
 *  7. Parallax: card images, video frames zoom in
 *  8. Text fill on scroll ([data-text-fill])
 *  9. Marquee skews with scroll speed and follows scroll direction
 * 10. Process steps: pinned line fill that attaches each step
 * 11. Timeline: line fills and items light up
 * 12. Pricing cards flip in, stats and logos pop
 * 13. Footer slides up, footer word rises
 * 14. Rolling button text
 * 15. Magnetic buttons
 * 16. 3D tilt on cards
 * 17. Hero images follow the pointer
 * 18. Hover preview images follow the cursor (awards, service list)
 * 19. Custom cursor
 * 20. Scroll progress bar
 * 21. Card groups rise and tip up in 3D, testimonials drop in, FAQ rows slide in
 * 22. Shop grid: products pop up, their photo settles
 * 23. Gallery and project tiles wipe up
 * 24. Hero scroll-out: content drifts up and fades, video zooms
 * 25. Hand-drawn underline is drawn after the title
 * 26. Call-to-action box grows into place
 * 27. Project and gallery tiles lean with scroll speed
 * 28. Filter: shown items pop back in
 * 29. Accordion, tabs and pricing toggle: new content eases in
 * 30. Menus, mini cart, quick view and desktop dropdowns: items cascade in
 */
(function ($) {
	'use strict';

	if (!window.gsap || !window.ScrollTrigger || !window.SplitText) return;

	var gsap = window.gsap;
	var ScrollTrigger = window.ScrollTrigger;
	var SplitText = window.SplitText;
	gsap.registerPlugin(ScrollTrigger, SplitText);
	if (window.ScrambleTextPlugin) gsap.registerPlugin(window.ScrambleTextPlugin);
	ScrollTrigger.config({ ignoreMobileResize: true });

	var root = document.documentElement;
	var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
	var EASE = 'expo.out';
	root.classList.add('gsap-ready');

	// The first screen animates right away; everything else waits for its scroll position.
	var inFirstScreen = function (el) { return el.getBoundingClientRect().top < window.innerHeight * 0.9; };
	var trigger = function (el, start) { return inFirstScreen(el) ? undefined : { trigger: el, start: start || 'top 85%', once: true }; };
	var takeOver = function (el) { $(el).removeClass('reveal').addClass('gsap-done'); gsap.set(el, { opacity: 1 }); };

	/* 1. Header intro ------------------------------------------------------- */
	gsap.from('.site-header .navbar > .container > *, .shop-mainbar .container > *', {
		y: -24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06, delay: 0.05, clearProps: 'transform,opacity'
	});

	/* 2. Big titles: letters rise in 3D -------------------------------------- */
	$('.hero-title, .page-hero h1, .video-hero__title, .statement-hero__title, .splash__title, .error-dark__title, .contact-hero__title, .contact-split__title, .cta-title, .footer-cta h2, .post-header h1, .product-title').each(function () {
		var el = this;
		takeOver(el);
		var split = SplitText.create(el, { type: 'words,chars', mask: 'words', ignore: '.text-rotator, svg' });
		gsap.from(split.chars, {
			yPercent: 115, rotateX: -70, opacity: 0, transformOrigin: '50% 100%',
			duration: 1.1, ease: EASE, stagger: 0.022, delay: inFirstScreen(el) ? 0.25 : 0,
			scrollTrigger: trigger(el),
			onComplete: function () { split.revert(); }
		});
	});

	/* 3. Section titles: lines slide up from a mask -------------------------- */
	$('.section-title, .feature-panel__title, .work-row h3, .service-row h3, .service-item h2, .related-title, .el-head h2, .widget-title').not('.gsap-done').each(function () {
		var el = this;
		takeOver(el);
		var split = SplitText.create(el, { type: 'lines', mask: 'lines' });
		gsap.from(split.lines, {
			yPercent: 105, duration: 1, ease: EASE, stagger: 0.1,
			scrollTrigger: trigger(el, 'top 88%'),
			onComplete: function () { split.revert(); }
		});
	});

	/* 4. Eyebrow labels: scrambled text -------------------------------------- */
	if (window.ScrambleTextPlugin) {
		$('.eyebrow').each(function () {
			var el = this;
			var text = $(el).text().trim();
			if (!text || $(el).children().length) return;
			takeOver(el);
			var st = trigger(el, 'top 92%');
			gsap.from(el, { opacity: 0, x: -20, duration: 0.6, ease: 'power2.out', scrollTrigger: st, clearProps: 'transform' });
			gsap.to(el, { duration: 1.2, scrambleText: { text: text, chars: 'upperCase', speed: 0.6, revealDelay: 0.2 }, scrollTrigger: st ? { trigger: el, start: 'top 92%', once: true } : undefined });
		});
	}

	/* 21. Card groups: rows of cards rise and tip up in 3D -------------------- */
	var revealOf = function (sel) {
		// the .reveal element that is, or wraps, each matching card
		return $(sel).map(function () { return $(this).closest('.reveal')[0] || null; }).get().filter(function (el, i, arr) { return arr.indexOf(el) === i && !el.classList.contains('gsap-done'); });
	};
	var cardGroup = function (els, from, extra) {
		if (!els.length) return;
		els.forEach(takeOver);
		gsap.set(els, { opacity: 0 });
		ScrollTrigger.batch(els, {
			start: 'top 90%',
			once: true,
			onEnter: function (batch) {
				gsap.fromTo(batch, $.extend({ opacity: 0 }, from), $.extend({ opacity: 1, x: 0, y: 0, rotationX: 0, rotation: 0, scale: 1, duration: 1.1, ease: 'power4.out', stagger: 0.1, overwrite: true, clearProps: 'transform' }, extra || {}));
			}
		});
	};
	cardGroup(revealOf('.bento-card, .service-card, .feature-card, .post-card, .contact-card, .el-card, .topic-card, .dept-card, .price-card--plain, .job, .office-card'),
		{ y: 90, rotationX: 22, transformPerspective: 1000, transformOrigin: '50% 100%' });
	// testimonials drop in with a small alternating tilt
	cardGroup(revealOf('.testi-card, .mini-testi, .testi-card--sm'), { y: 70, rotation: function (i) { return i % 2 ? 3 : -3; } }, { ease: 'back.out(1.4)' });
	// FAQ rows slide in from the side
	cardGroup(revealOf('.accordion-item'), { x: -50 }, { stagger: 0.07, duration: 0.9 });

	/* 22. Shop grid: products pop up, their photo settles -------------------- */
	(function () {
		var cols = revealOf('.product-card');
		if (!cols.length) return;
		cols.forEach(takeOver);
		gsap.set(cols, { opacity: 0 });
		ScrollTrigger.batch(cols, {
			start: 'top 92%',
			once: true,
			onEnter: function (batch) {
				gsap.fromTo(batch, { opacity: 0, y: 60, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power4.out', stagger: 0.08, overwrite: true, clearProps: 'transform' });
				gsap.fromTo($(batch).find('.product-card__media img').toArray(), { scale: 1.25 }, { scale: 1, duration: 1.4, ease: EASE, stagger: 0.08, clearProps: 'transform' });
			}
		});
	})();

	/* 23. Gallery and project tiles: wipe up from the bottom ---------------- */
	(function () {
		var cols = revealOf('.gallery-item, .work');
		if (!cols.length) return;
		cols.forEach(takeOver);
		ScrollTrigger.batch(cols, {
			start: 'top 92%',
			once: true,
			onEnter: function (batch) {
				gsap.fromTo(batch, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut', stagger: 0.1, clearProps: 'clipPath' });
			}
		});
		gsap.set(cols, { clipPath: 'inset(100% 0% 0% 0%)' });
	})();

	/* 5. Reveal elements: staggered batches ---------------------------------- */
	var fromX = function (i, el) { return el.classList.contains('reveal--left') ? -70 : el.classList.contains('reveal--right') ? 70 : 0; };
	var fromY = function (i, el) { return el.classList.contains('reveal--left') || el.classList.contains('reveal--right') ? 0 : 60; };
	var fromScale = function (i, el) { return el.classList.contains('reveal--zoom') ? 0.88 : 0.97; };
	ScrollTrigger.batch('.reveal:not(.gsap-done)', {
		start: 'top 90%',
		once: true,
		onEnter: function (batch) {
			gsap.fromTo(batch,
				{ opacity: 0, x: fromX, y: fromY, scale: fromScale },
				{ opacity: 1, x: 0, y: 0, scale: 1, duration: 1.1, ease: 'power4.out', stagger: 0.09, overwrite: true, clearProps: 'transform' });
		}
	});

	// Safety net: after a fast jump (End key, anchor link) show anything already passed.
	ScrollTrigger.addEventListener('scrollEnd', function () {
		var limit = window.innerHeight;
		$('.reveal:not(.gsap-done)').each(function () {
			if (this.getBoundingClientRect().top < limit && parseFloat(window.getComputedStyle(this).opacity) < 0.05) {
				gsap.to(this, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.6, ease: 'power2.out', clearProps: 'transform' });
			}
		});
		// the same for card groups and tiles taken over above
		$('.gsap-done').each(function () {
			if (this.getBoundingClientRect().top >= limit) return;
			var cs = window.getComputedStyle(this);
			if (parseFloat(cs.opacity) < 0.05) gsap.to(this, { opacity: 1, y: 0, x: 0, rotationX: 0, rotation: 0, scale: 1, duration: 0.6, clearProps: 'transform' });
			if (cs.clipPath && cs.clipPath.indexOf('100%') !== -1) gsap.to(this, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, clearProps: 'clipPath' });
		});
	});

	/* 6. Images: clip-path wipe + zoom out, team photo curtain --------------- */
	$('.hero-visual__main, .about-visual__img, .hero-2__img, .about-hero__media, .project-hero-img, .feature-panel__img, .deal-img, .member-photo, .post-cover, .work-row__img, .store-collage__main, .about-collage img, .mosaic img, .office-card__img').each(function () {
		var el = this;
		var radius = window.getComputedStyle(el).borderRadius || '0px';
		var st = trigger(el);
		gsap.fromTo(el, { clipPath: 'inset(14% 10% 14% 10% round ' + radius + ')' }, { clipPath: 'inset(0% 0% 0% 0% round ' + radius + ')', duration: 1.4, ease: EASE, scrollTrigger: st, clearProps: 'clipPath' });
		var img = el.tagName === 'IMG' ? null : el.querySelector('img');
		if (img) gsap.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.7, ease: EASE, scrollTrigger: st ? { trigger: el, start: 'top 85%', once: true } : undefined, clearProps: 'transform' });
	});
	$('.team-card__img').each(function () {
		var el = this;
		gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: trigger(el, 'top 90%'), clearProps: 'clipPath' });
	});

	/* 7. Parallax: card images, video frames zoom in -------------------------
	 * Images move with yPercent (transform). Hover zooms use the CSS "scale" property
	 * in this style, so both work together.
	 */
	gsap.utils.toArray('.work__img img, .post-card__img img, .case-card img, .promo-banner img').forEach(function (img) {
		gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
	});
	$('.showreel__frame, .video-box').each(function () {
		gsap.fromTo(this, { scale: 0.86 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: this, start: 'top bottom', end: 'center center', scrub: true } });
	});

	/* 8. Text fill on scroll: words go from faint to full colour ------------- */
	$('[data-text-fill], .section-statement').not('.section-title').each(function () {
		var el = this;
		takeOver(el);
		var split = SplitText.create(el, { type: 'words' });
		gsap.fromTo(split.words, { opacity: 0.15 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
	});

	/* 9. Marquee skews with scroll speed and follows scroll direction -------- */
	var groups = gsap.utils.toArray('.marquee__group');
	if (groups.length) {
		var skewTo = gsap.quickTo(groups, 'skewX', { duration: 0.4, ease: 'power3' });
		var lastDir = 1;
		ScrollTrigger.create({
			onUpdate: function (self) {
				skewTo(gsap.utils.clamp(-12, 12, self.getVelocity() / -300));
				if (self.direction !== lastDir) {
					lastDir = self.direction;
					$('.marquee__track').css('animation-direction', lastDir === -1 ? 'reverse' : 'normal');
				}
			}
		});
	}

	/* 10. Process steps: pin the section, fill the line, attach each step ---- */
	var mm = gsap.matchMedia();
	$('.steps').each(function () {
		var steps = this;
		var $items = $(steps).children('.step');
		var fill = steps.querySelector('.steps__fill');
		var n = $items.length;
		var current = -1;
		var setActive = function (progress) {
			var idx = Math.floor(progress * (n - 1) + 0.03);
			if (idx === current) return; // only touch the DOM when a new step is reached
			current = idx;
			$items.each(function (i) { this.classList.toggle('is-active', i <= idx); });
		};
		mm.add('(min-width: 992px)', function () {
			var section = $(steps).closest('section')[0] || steps;
			var tl = gsap.timeline({
				scrollTrigger: {
					trigger: section,
					start: 'center center',
					end: '+=' + Math.round(window.innerHeight * 0.9),
					pin: true,
					scrub: 0.5,
					anticipatePin: 1,
					onUpdate: function (self) { setActive(self.progress); }
				}
			});
			tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 }, 0);
			$items.each(function (i) {
				tl.fromTo($(this).find('h3, p').toArray(), { y: 24, opacity: 0.35 }, { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out' }, n > 1 ? i / (n - 1) * 0.95 : 0);
			});
			return function () { current = -1; $items.removeClass('is-active'); };
		});
		mm.add('(max-width: 991.98px)', function () {
			$items.each(function () {
				var item = this;
				ScrollTrigger.create({ trigger: item, start: 'top 75%', onEnter: function () { item.classList.add('is-active'); }, onLeaveBack: function () { item.classList.remove('is-active'); } });
			});
		});
	});

	/* 11. Timeline: line fills and items light up ---------------------------- */
	$('.timeline').each(function () {
		var line = $('<span class="timeline__fill" aria-hidden="true"></span>').appendTo(this)[0];
		gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: this, start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } });
		$(this).children('.timeline-item').each(function () {
			var item = this;
			ScrollTrigger.create({ trigger: item, start: 'top 65%', onEnter: function () { item.classList.add('is-active'); }, onLeaveBack: function () { item.classList.remove('is-active'); } });
		});
	});

	/* 12. Pricing cards flip in, stats and logos pop ------------------------- */
	$('.price-card, .package').each(function (i) {
		takeOver(this.parentNode);
		gsap.from(this, { rotationY: i % 3 === 1 ? 0 : (i % 3 === 0 ? -35 : 35), rotationX: 12, y: 80, opacity: 0, transformPerspective: 1200, duration: 1.3, ease: EASE, delay: (i % 3) * 0.12, clearProps: 'transform', scrollTrigger: { trigger: this, start: 'top 88%', once: true } });
	});
	$('.stats').each(function () {
		gsap.from($(this).find('.stat').toArray(), { y: 50, scale: 0.8, opacity: 0, duration: 1, ease: 'back.out(1.6)', stagger: 0.12, clearProps: 'transform', scrollTrigger: { trigger: this, start: 'top 85%', once: true } });
	});
	$('.logo-strip, .logo-grid, .rating-strip').each(function () {
		gsap.from($(this).find('.client-logo, .rating-strip > div').toArray(), { y: 30, opacity: 0, rotation: -6, duration: 0.9, ease: 'back.out(2)', stagger: 0.07, clearProps: 'transform', scrollTrigger: { trigger: this, start: 'top 90%', once: true } });
	});

	/* 13. Footer slides up, footer word rises -------------------------------- */
	$('.site-footer > .container').each(function () {
		gsap.from(this, { yPercent: 14, opacity: 0.5, ease: 'none', scrollTrigger: { trigger: this.parentNode, start: 'top bottom', end: 'top 40%', scrub: true } });
	});
	$('.footer-word').each(function () {
		var split = SplitText.create(this, { type: 'chars', mask: 'chars' });
		gsap.from(split.chars, { yPercent: 100, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: this, start: 'top bottom', end: 'bottom 85%', scrub: true } });
	});

	/* 14. Rolling button text: the label slides up, a copy slides in -------- */
	$('.btn').not('.btn-sm, [data-add-to-cart], .slider-btn').each(function () {
		$(this).contents().filter(function () { return this.nodeType === 3 && String(this.nodeValue).trim(); }).each(function () {
			var $roll = $('<span class="roll"><span></span><span aria-hidden="true"></span></span>');
			$roll.children().text(String(this.nodeValue).trim());
			$(this).replaceWith($roll);
		});
	});

	if (finePointer) {
		/* 15. Magnetic buttons ------------------------------------------------ */
		$('.btn-lg, .ring-btn, .footer-round-btn, .showreel .play-btn, .burger-btn, .slider-btn, .icon-btn--lg, .to-top').each(function () {
			var el = this;
			var strength = el.classList.contains('ring-btn') || el.classList.contains('footer-round-btn') ? 0.45 : 0.3;
			var xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
			var yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
			$(el).on('mousemove', function (e) {
				var r = el.getBoundingClientRect();
				xTo((e.clientX - r.left - r.width / 2) * strength);
				yTo((e.clientY - r.top - r.height / 2) * strength);
			}).on('mouseleave', function () { gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }); });
		});

		/* 16. 3D tilt on cards ------------------------------------------------ */
		$('.bento-card, .service-card, .feature-card, .team-card__img, .el-card, .topic-card, .dept-card, .contact-card').each(function () {
			var card = this;
			var rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3' });
			var ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3' });
			$(card).on('mouseenter', function () { gsap.set(card, { transformPerspective: 900 }); })
				.on('mousemove', function (e) {
					var r = card.getBoundingClientRect();
					ry(((e.clientX - r.left) / r.width - 0.5) * 10);
					rx(((e.clientY - r.top) / r.height - 0.5) * -10);
				}).on('mouseleave', function () { rx(0); ry(0); });
		});

		/* 17. Hero images follow the pointer (depth parallax) ---------------- */
		$('.hero, .hero-2, .store-hero').each(function () {
			// elements with their own CSS keyframe animation (chips, ring, badge) are left alone
			var movers = $(this).find('.hero-visual__main, .hero-visual__sub, .store-collage__main, .store-collage__a, .store-collage__b, .hero-2__img').toArray().map(function (el, i) {
				var depth = el.matches('.hero-visual__sub, .store-collage__a, .store-collage__b') ? 26 : 14;
				return { x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }), d: depth * (i % 2 ? -1 : 1) };
			});
			$(this).on('mousemove', function (e) {
				var px = e.clientX / window.innerWidth - 0.5;
				var py = e.clientY / window.innerHeight - 0.5;
				movers.forEach(function (m) { m.x(px * m.d); m.y(py * m.d); });
			}).on('mouseleave', function () { movers.forEach(function (m) { m.x(0); m.y(0); }); });
		});

		/* 18. Hover preview images follow the cursor ------------------------- */
		$('.award, .service-item').each(function () {
			var row = this;
			var img = row.querySelector('img');
			if (!img) return;
			var xTo = gsap.quickTo(img, 'x', { duration: 0.6, ease: 'power3' });
			var yTo = gsap.quickTo(img, 'y', { duration: 0.6, ease: 'power3' });
			$(row).on('mousemove', function (e) {
				var r = row.getBoundingClientRect();
				xTo((e.clientX - r.left - r.width * 0.7) * 0.35);
				yTo((e.clientY - r.top - r.height / 2) * 0.6);
			});
		});

		/* 19. Custom cursor ---------------------------------------------------- */
		var $cursor = $('<div class="gsap-cursor is-active" aria-hidden="true"><span class="gsap-cursor__label">View</span></div>').appendTo('body');
		var cx = gsap.quickTo($cursor[0], 'x', { duration: 0.35, ease: 'power3' });
		var cy = gsap.quickTo($cursor[0], 'y', { duration: 0.35, ease: 'power3' });
		var LINKS = 'a, button, input, select, textarea, label, [role="tab"]';
		var MEDIA = '.work, .gallery-item, .case-card, .product-card__media, .post-card__img, .work-row__img, .showreel__frame, .project-gallery a';
		$(window).on('mousemove', function (e) { cx(e.clientX); cy(e.clientY); });
		$(document).on('mouseleave', function () { $cursor.removeClass('is-active'); })
			.on('mouseenter', function () { $cursor.addClass('is-active'); })
			.on('mouseover', function (e) {
				var media = !!e.target.closest(MEDIA);
				$cursor.toggleClass('is-media', media).toggleClass('is-link', !media && !!e.target.closest(LINKS));
			});
	}

	/* 20. Scroll progress bar ------------------------------------------------ */
	if (!document.querySelector('.reading-progress')) {
		var bar = $('<div class="gsap-progress" aria-hidden="true"></div>').appendTo('body')[0];
		gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
	}

	/* 24. Hero scroll-out: content drifts up and fades, video zooms ---------- */
	$('.hero, .hero-2, .video-hero, .page-hero, .store-hero, .statement-hero').each(function () {
		var hero = this;
		var content = $(hero).children('.container').first().toArray();
		if (content.length) {
			gsap.to(content, { y: -90, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
		}
		var media = hero.querySelector('.video-hero__media');
		if (media) gsap.to(media, { scale: 1.15, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
	});
	// Collage hero (home 1): the three tiles drift at different speeds as the page scrolls
	gsap.utils.toArray('.hero-collage__item').forEach(function (item, i) {
		gsap.to(item, { yPercent: [-6, -14, -22][i] || -10, ease: 'none', scrollTrigger: { trigger: '.hero-collage', start: 'top 60%', end: 'bottom top', scrub: true } });
	});

	/* 25. Hand-drawn underline is drawn after the title letters -------------- */
	$('.hl svg path').each(function () {
		var path = this;
		var len = path.getTotalLength ? Math.ceil(path.getTotalLength()) + 2 : 400;
		gsap.set(path, { animation: 'none', strokeDasharray: len, strokeDashoffset: len });
		var title = $(path).closest('h1, h2')[0] || path;
		gsap.to(path, { strokeDashoffset: 0, duration: 1, ease: 'power3.inOut', delay: inFirstScreen(title) ? 1.1 : 0.5, scrollTrigger: trigger(title) });
	});

	/* 26. Call-to-action box grows into place as it scrolls in ------------- */
	$('.cta-box').each(function () {
		takeOver(this);
		gsap.fromTo(this, { scale: 0.86, y: 60 }, { scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: this, start: 'top bottom', end: 'center 60%', scrub: 0.6 } });
	});

	/* 27. Project and gallery tiles lean with scroll speed ----------------- */
	var tiles = gsap.utils.toArray('.work__img, .gallery-item'); // not .work itself: its caption uses backdrop-filter
	if (tiles.length) {
		var leanTo = gsap.quickTo(tiles, 'skewY', { duration: 0.5, ease: 'power3' });
		ScrollTrigger.create({ onUpdate: function (self) { leanTo(gsap.utils.clamp(-3, 3, self.getVelocity() / -600)); } });
	}

	/* 28. Portfolio and gallery filter: shown items pop back in ------------ */
	$('[data-filter-group] .filter-btn').on('click', function () {
		var target = $(this).closest('[data-filter-group]').attr('data-filter-group');
		var shown = $(target).find('[data-cat]').not('.is-hidden').toArray();
		gsap.fromTo(shown, { opacity: 0, scale: 0.9, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05, overwrite: true, clearProps: 'transform' });
	});

	/* 29. Accordion, tabs and pricing toggle: new content eases in --------- */
	$(document).on('show.bs.collapse', '.accordion-collapse', function () {
		gsap.from($(this).find('.accordion-body > *').toArray(), { y: 14, opacity: 0, duration: 0.5, ease: 'power2.out', stagger: 0.05, delay: 0.1, clearProps: 'transform,opacity' });
	});
	$(document).on('shown.bs.tab', '[data-bs-toggle="tab"], [data-bs-toggle="pill"]', function () {
		var pane = document.querySelector(this.getAttribute('data-bs-target') || this.getAttribute('href'));
		if (pane) gsap.from($(pane).children().toArray(), { y: 24, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform,opacity' });
	});
	$('.billing-toggle .switch').on('click', function () {
		var amounts = $(this).closest('section').find('.price__amount').toArray();
		gsap.fromTo(amounts, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.55, ease: 'back.out(2)', stagger: 0.06, clearProps: 'transform' });
	});

	/* 30. Menus, mini cart and quick view: items arrive one by one --------- */
	$(document).on('show.bs.offcanvas', '.offcanvas', function () {
		var items = this.id === 'miniCart' ? $(this).find('.mini-item, .mini-cart__foot').toArray() : $(this).find('.offcanvas-body .main-nav > li, .offcanvas-body > *:not(.main-nav)').toArray();
		gsap.fromTo(items, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.05, delay: 0.15, clearProps: 'transform,opacity' });
	});
	$(document).on('shown.bs.modal', '#quickView', function () {
		gsap.from($(this).find('.modal-body .row > *, [data-qv-name], [data-qv-price], [data-cart-form]').toArray(), { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform,opacity' });
	});
	if (finePointer) {
		// desktop dropdowns open on hover (CSS), their links follow in a quick cascade
		$('.main-nav .dropdown').on('mouseenter', function () {
			if (window.innerWidth < 992) return;
			gsap.fromTo($(this).children('.dropdown-menu').find('.dropdown-item, .mega-col > *, .mega-promo').toArray(), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out', stagger: 0.015, overwrite: true, clearProps: 'transform,opacity' });
		});
	}

	// Recalculate positions once fonts and images have settled
	$(window).on('load', function () { ScrollTrigger.refresh(); });
	if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
})(jQuery);

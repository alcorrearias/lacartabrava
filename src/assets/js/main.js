/*!
 * Simply - main.js
 * jQuery (4.0 here, 3.7 in WordPress also works) + Bootstrap 5.3 bundle (and Swiper on pages with sliders) are loaded before this file.
 * Written for jQuery so it drops straight into WordPress, which ships jQuery in core.
 *
 *  1. Header on scroll + back to top
 *  2. Dark mode toggle
 *  3. Search overlay
 *  4. Scroll reveal, counters, skill bars
 *  5. Portfolio filter
 *  6. Pricing monthly / yearly
 *  7. Sliders (Swiper)
 *  8. Lightbox
 *  9. Demo forms (contact, newsletter, comments)
 * 10. Full-screen menu (header 5)
 * 11. Rotating words
 * 12. Background video controls
 * 13. Video modal
 * 14. Shop demo interactions
 * 15. Mobile menu, year
 */
(function ($) {
	'use strict';
	window.simplyReady = true; // tells the head script that JS loaded (otherwise content is shown after 4s)

	var $win = $(window);
	var $doc = $(document);
	var $body = $('body');
	var root = document.documentElement;
	var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/* 1. Header on scroll + back to top ------------------------------------ */
	var $header = $('.site-header').first();
	var $toTop = $('.to-top');
	var $progress = $('.reading-progress');
	var ticking = false;

	function onScroll() {
		var y = $win.scrollTop();
		$header.toggleClass('is-scrolled', y > 20);
		$toTop.toggleClass('is-visible', y > 600);
		if ($progress.length) {
			var h = $doc.height() - $win.height();
			$progress.css('transform', 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0) + ')');
		}
		ticking = false;
	}

	$win.on('scroll', function () {
		if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
	});
	window.requestAnimationFrame(onScroll); // first check after the first paint, so it does not hold up rendering

	$toTop.on('click', function () { window.scrollTo({ top: 0 }); });

	/* 2. Dark mode toggle -------------------------------------------------- */
	$('.theme-toggle').on('click', function () {
		var next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
		root.setAttribute('data-bs-theme', next);
		try { localStorage.setItem('simply-theme', next); } catch (e) { /* storage blocked */ }
	});

	/* 3. Search overlay ---------------------------------------------------- */
	var $search = $('.search-overlay');
	if ($search.length) {
		var openSearch = function () {
			$search.addClass('is-open').removeAttr('inert');
			setTimeout(function () { $search.find('input').first().trigger('focus'); }, 100);
		};
		var closeSearch = function () { $search.removeClass('is-open').attr('inert', ''); };
		$('[data-search-open]').on('click', openSearch);
		$search.find('.search-close').on('click', closeSearch);
		$search.on('click', function (e) { if (e.target === this) closeSearch(); });
		$doc.on('keydown', function (e) { if (e.key === 'Escape' && $search.hasClass('is-open')) closeSearch(); });
	}

	/* 4. Scroll reveal, counters, skill bars -------------------------------- */
	function countUp(el) {
		var raw = el.getAttribute('data-count');
		var end = parseFloat(raw) || 0;
		var decimals = (raw.split('.')[1] || '').length;
		if (reduceMotion) { el.textContent = end.toFixed(decimals); return; }
		var start = null;
		var step = function (ts) {
			if (!start) start = ts;
			var p = Math.min((ts - start) / 1600, 1);
			el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(decimals);
			if (p < 1) window.requestAnimationFrame(step);
		};
		window.requestAnimationFrame(step);
	}

	function show(el) {
		if (el.simplyShown) return;
		el.simplyShown = true;
		var $el = $(el);
		if ($el.is('[data-count]')) countUp(el);
		else if ($el.is('[data-width]')) $el.css('width', $el.attr('data-width'));
		else $el.addClass('is-visible');
	}

	/* Animation style: "simple" (default, CSS + IntersectionObserver) or "gsap"
	 * (<html data-animation="gsap">). The GSAP files are only downloaded when needed, and very
	 * low-end devices or data-saver visitors keep the simple style.
	 */
	var lowEnd = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || (navigator.connection && navigator.connection.saveData);
	var gsapMode = root.getAttribute('data-animation') === 'gsap' && !reduceMotion && !lowEnd;
	if (gsapMode) {
		var base = ($('script[src*="js/main.js"]').attr('src') || 'assets/js/main.js').replace(/js\/main\.js.*$/, '');
		var files = ['vendor/gsap/gsap.min.js', 'vendor/gsap/ScrollTrigger.min.js', 'vendor/gsap/SplitText.min.js', 'vendor/gsap/ScrambleTextPlugin.min.js', 'js/gsap-animations.js'];
		var fallback = setTimeout(function () { root.classList.remove('gsap-on'); $('.reveal').addClass('is-visible'); }, 4000);
		root.classList.add('gsap-on');
		var loadNext = function (i) {
			if (i >= files.length) {
				clearTimeout(fallback);
				if (!root.classList.contains('gsap-ready')) { root.classList.remove('gsap-on'); $('.reveal').addClass('is-visible'); }
				return;
			}
			var s = document.createElement('script');
			s.src = base + files[i];
			s.onload = function () { loadNext(i + 1); };
			s.onerror = function () { clearTimeout(fallback); root.classList.remove('gsap-on'); $('.reveal').addClass('is-visible'); };
			document.body.appendChild(s);
		};
		loadNext(0);
	}

	var $watched = gsapMode ? $('[data-count], [data-width]') : $('.reveal, [data-count], [data-width]');
	if ('IntersectionObserver' in window) {
		var io = new IntersectionObserver(function (entries) {
			$.each(entries, function (i, entry) {
				if (!entry.isIntersecting) return;
				show(entry.target);
				io.unobserve(entry.target);
			});
		}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
		$watched.each(function () { io.observe(this); });
		// Safety net: if a late layout shift (fonts, images) made the observer miss something
		// already on screen, show it after load.
		$(window).on('load', function () {
			setTimeout(function () {
				$watched.each(function () {
					var r = this.getBoundingClientRect();
					if (r.top < window.innerHeight && r.bottom > 0) { show(this); io.unobserve(this); }
				});
			}, 600);
		});
	} else {
		$watched.each(function () { show(this); });
	}

	/* Process steps: a line fills from step to step and each step lights up when the
	 * line reaches it. Simple style: runs once when the steps come into view.
	 * GSAP style: gsap-animations.js scrubs it with the scroll position instead.
	 */
	$('.steps').each(function () {
		var $steps = $(this);
		$steps.append('<span class="steps__track" aria-hidden="true"><span class="steps__fill"></span></span>');
		$steps.children('.step').each(function (i) { this.style.setProperty('--i', i); });
		if (gsapMode) return;
		if ('IntersectionObserver' in window) {
			var stepIo = new IntersectionObserver(function (entries) {
				if (entries[0].isIntersecting) { $steps.addClass('is-run'); stepIo.disconnect(); }
			}, { threshold: 0.4 });
			stepIo.observe(this);
		} else {
			$steps.addClass('is-run');
		}
	});

	/* 5. Portfolio filter -------------------------------------------------- */
	$('[data-filter-group]').each(function () {
		var $group = $(this);
		var $target = $($group.attr('data-filter-group'));
		if (!$target.length) return;
		var $btns = $group.find('.filter-btn');
		$btns.on('click', function () {
			var cat = $(this).attr('data-filter');
			$btns.removeClass('is-active').attr('aria-pressed', 'false');
			$(this).addClass('is-active').attr('aria-pressed', 'true');
			$target.find('[data-cat]').each(function () {
				var visible = cat === '*' || $(this).attr('data-cat').split(' ').indexOf(cat) !== -1;
				$(this).toggleClass('is-hidden', !visible);
				if (visible) $(this).addClass('is-visible');
			});
		});
	});

	/* 6. Pricing monthly / yearly ------------------------------------------ */
	$('.billing-toggle .switch').on('click', function () {
		var $sw = $(this);
		var $scope = $sw.closest('section');
		var yearly = $sw.attr('aria-checked') !== 'true';
		var key = yearly ? 'data-yearly' : 'data-monthly';
		$sw.attr('aria-checked', yearly ? 'true' : 'false');
		$scope.find('[data-billing]').each(function () {
			$(this).toggleClass('is-on', $(this).attr('data-billing') === (yearly ? 'yearly' : 'monthly'));
		});
		$scope.find('.price').each(function () {
			var $p = $(this);
			var $amount = $p.find('.price__amount');
			var $per = $p.find('.price__per');
			if (!$amount.length) return;
			$p.addClass('is-switching');
			setTimeout(function () {
				$amount.text($amount.attr(key));
				$per.text($per.attr(key));
				$p.removeClass('is-switching');
			}, 180);
		});
	});

	/* 7. Sliders (Swiper) ----------------------------------------------------
	 * Add data-swiper="testimonials|hero|cards|gallery|logos" to a .swiper element.
	 * Navigation/pagination elements are looked up inside the closest [data-slider] wrapper.
	 */
	var initSliders = function () {
		var autoplay = function (delay) { return reduceMotion ? false : { delay: delay, disableOnInteraction: true, pauseOnMouseEnter: true }; };
		var presets = {
			testimonials: function () {
				return { loop: true, speed: 700, spaceBetween: 24, autoplay: autoplay(6000) };
			},
			cards: function () {
				return { speed: 700, spaceBetween: 24, slidesPerView: 1.1, autoplay: autoplay(5000), breakpoints: { 576: { slidesPerView: 1.6 }, 768: { slidesPerView: 2.2 }, 1200: { slidesPerView: 3 } } };
			},
			logos: function () {
				return { loop: true, speed: 4000, slidesPerView: 2, spaceBetween: 32, allowTouchMove: false, autoplay: reduceMotion ? false : { delay: 0, disableOnInteraction: false }, breakpoints: { 576: { slidesPerView: 3 }, 992: { slidesPerView: 5 } } };
			},
			hero: function ($wrap) {
				var $bar = $wrap.find('.hero-progress span');
				return {
					loop: true, speed: 1100, effect: 'fade', fadeEffect: { crossFade: true }, autoplay: autoplay(6500),
					on: {
						autoplayTimeLeft: function (s, time, ratio) { $bar.css('transform', 'scaleX(' + (1 - ratio) + ')'); }
					}
				};
			},
			gallery: function ($wrap) {
				var $thumbs = $wrap.find('.gallery-thumbs');
				var opts = { speed: 700, spaceBetween: 16, loop: false };
				if ($thumbs.length) {
					opts.thumbs = { swiper: new window.Swiper($thumbs[0], { spaceBetween: 12, slidesPerView: 3, watchSlidesProgress: true, breakpoints: { 768: { slidesPerView: 5 } } }) };
				}
				return opts;
			}
		};
		var pad2 = function (n) { return ('0' + n).slice(-2); };

		$('[data-swiper]').each(function () {
			var $el = $(this);
			var type = $el.attr('data-swiper');
			var $wrap = $el.closest('[data-slider]');
			if (!$wrap.length) $wrap = $el.parent();
			var opts = presets[type] ? presets[type]($wrap) : {};
			var $prev = $wrap.find('.slider-prev').first();
			var $next = $wrap.find('.slider-next').first();
			var $dots = $wrap.find('.slider-dots').first();
			var $fraction = $wrap.find('.slider-fraction').first();
			if ($prev.length && $next.length) opts.navigation = { prevEl: $prev[0], nextEl: $next[0] };
			if ($dots.length) opts.pagination = { el: $dots[0], clickable: true };
			if ($fraction.length) opts.pagination = { el: $fraction[0], type: 'fraction', formatFractionCurrent: pad2, formatFractionTotal: pad2 };
			opts.a11y = { enabled: true };
			new window.Swiper(this, opts);
		});
		if (window.ScrollTrigger) window.ScrollTrigger.refresh();
	};
	// Swiper is downloaded only when a page has sliders: right away if one is near the first screen,
	// otherwise when the visitor scrolls close to it. This keeps 150 KB off the first load.
	var $sliders = $('[data-swiper]');
	var loadSwiper = function () {
		if (loadSwiper.done) return;
		loadSwiper.done = true;
		if (window.Swiper) { initSliders(); return; }
		var s = document.createElement('script');
		s.src = ($('script[src*="js/main.js"]').attr('src') || 'assets/js/main.js').replace(/js\/main\.js.*$/, '') + 'vendor/swiper-bundle.min.js';
		s.onload = initSliders;
		document.body.appendChild(s);
	};
	if ($sliders.length) {
		var nearTop = $sliders.toArray().some(function (el) { return el.getBoundingClientRect().top < window.innerHeight * 1.5; });
		if (nearTop || window.Swiper || !('IntersectionObserver' in window)) {
			loadSwiper();
		} else {
			var swiperIo = new IntersectionObserver(function (entries) {
				if (entries.some(function (e) { return e.isIntersecting; })) { swiperIo.disconnect(); loadSwiper(); }
			}, { rootMargin: '800px 0px' });
			$sliders.each(function () { swiperIo.observe(this); });
		}
	}

	/* 8. Lightbox: <a href="big.jpg" data-lightbox="group-name"> ----------- */
	var $lbLinks = $('[data-lightbox]');
	if ($lbLinks.length) {
		var $box = $('<div class="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">' +
			'<img alt=""><button type="button" class="lightbox__close" aria-label="Close"><i class="bi bi-x-lg"></i></button>' +
			'<button type="button" class="lightbox__prev" aria-label="Previous image"><i class="bi bi-chevron-left"></i></button>' +
			'<button type="button" class="lightbox__next" aria-label="Next image"><i class="bi bi-chevron-right"></i></button>' +
			'<div class="lightbox__count"></div></div>').appendTo($body);
		var $lbImg = $box.find('img');
		var $lbCount = $box.find('.lightbox__count');
		var $list = $();
		var index = 0;
		var $opener = $();

		var render = function () {
			var $a = $list.eq(index);
			$lbImg.attr({ src: $a.attr('href'), alt: $a.find('img').attr('alt') || '' });
			$lbCount.text((index + 1) + ' / ' + $list.length);
			$box.find('.lightbox__prev, .lightbox__next').prop('hidden', $list.length < 2);
		};
		var openBox = function ($a) {
			$list = $('[data-lightbox="' + $a.attr('data-lightbox') + '"]');
			index = $list.index($a);
			$opener = $a;
			render();
			$box.addClass('is-open');
			$box.find('.lightbox__close').trigger('focus');
		};
		var closeBox = function () { $box.removeClass('is-open'); $opener.trigger('focus'); };
		var go = function (d) { index = (index + d + $list.length) % $list.length; render(); };

		$lbLinks.on('click', function (e) { e.preventDefault(); openBox($(this)); });
		$box.find('.lightbox__close').on('click', closeBox);
		$box.find('.lightbox__prev').on('click', function () { go(-1); });
		$box.find('.lightbox__next').on('click', function () { go(1); });
		$box.on('click', function (e) { if (e.target === this) closeBox(); });
		$doc.on('keydown', function (e) {
			if (!$box.hasClass('is-open')) return;
			if (e.key === 'Escape') closeBox();
			if (e.key === 'ArrowLeft') go(-1);
			if (e.key === 'ArrowRight') go(1);
		});
	}

	/* 9. Demo forms ----------------------------------------------------------
	 * Forms with data-demo-form validate in the browser and show a success message.
	 * Connect them to your own backend or form service before going live (see documentation).
	 */
	$('form[data-demo-form]').attr('novalidate', '').on('submit', function (e) {
		e.preventDefault();
		var $form = $(this).addClass('was-validated');
		if (!this.checkValidity()) {
			$form.find(':invalid').first().trigger('focus');
			return;
		}
		// short "sending" state on the submit button, then the success message
		var form = this;
		var $btn = $form.find('[type="submit"]').first();
		if ($btn.hasClass('is-loading')) return;
		$btn.addClass('is-loading').attr('aria-busy', 'true').prop('disabled', true);
		setTimeout(function () {
			$btn.removeClass('is-loading').removeAttr('aria-busy').prop('disabled', false);
			var $alert = $form.find('.form-alert').addClass('is-visible');
			form.reset();
			$form.removeClass('was-validated');
			setTimeout(function () { $alert.removeClass('is-visible'); }, 6000);
		}, 700);
	});

	/* 10. Full-screen menu (header 5) --------------------------------------- */
	var $fullmenu = $('.fullmenu');
	if ($fullmenu.length) {
		var $fmOpener = $('[data-fullmenu-open]');
		var openMenu = function () {
			$fullmenu.removeAttr('inert').addClass('is-open');
			$body.addClass('menu-open');
			$fmOpener.attr('aria-expanded', 'true');
			setTimeout(function () { $fullmenu.find('[data-fullmenu-close]').trigger('focus'); }, 300);
		};
		var closeMenu = function () {
			$fullmenu.removeClass('is-open').attr('inert', '');
			$body.removeClass('menu-open');
			$fmOpener.attr('aria-expanded', 'false').trigger('focus');
		};
		$fmOpener.on('click', openMenu);
		$fullmenu.find('[data-fullmenu-close], a').on('click', closeMenu);
		$doc.on('keydown', function (e) { if (e.key === 'Escape' && $fullmenu.hasClass('is-open')) closeMenu(); });
	}

	/* 11. Rotating words: <span data-rotator><span class="is-active">one</span><span>two</span></span> */
	$('[data-rotator]').each(function () {
		var $words = $(this).children('span');
		if ($words.length < 2 || reduceMotion) return;
		var i = 0;
		setInterval(function () {
			var $current = $words.eq(i);
			i = (i + 1) % $words.length;
			$current.removeClass('is-active').addClass('is-leaving');
			$words.eq(i).removeClass('is-leaving').addClass('is-active');
			setTimeout(function () { $current.removeClass('is-leaving'); }, 700);
		}, 2600);
	});

	/* 12. Background video: pause button, reduced motion, data saver --------- */
	$('.video-hero').each(function () {
		var video = $(this).find('video')[0];
		var $toggle = $(this).find('[data-video-toggle]');
		if (!video) return;
		var setState = function (paused) {
			$toggle.toggleClass('is-paused', paused).attr('aria-label', paused ? 'Play background video' : 'Pause background video');
		};
		var saveData = navigator.connection && navigator.connection.saveData;
		if (reduceMotion || saveData) {
			setState(true);
		} else {
			var p = video.play();
			if (p && p.catch) p.catch(function () { setState(true); });
		}
		$toggle.on('click', function () {
			if (video.paused) { video.play(); setState(false); } else { video.pause(); setState(true); }
		});
	});

	/* 13. Video modal: play when opened, stop when closed -------------------- */
	$('.video-modal').each(function () {
		var video = $(this).find('video')[0];
		if (!video) return;
		$(this).on('shown.bs.modal', function () { video.play(); })
			.on('hide.bs.modal', function () { video.pause(); video.currentTime = 0; });
	});

	/* 14. Shop demo interactions ---------------------------------------------
	 * Front-end only: replace with your shop platform (WooCommerce, Shopify...).
	 */
	var money = function (n) { return '$' + n.toFixed(2); };
	var parsePrice = function (text) {
		var all = String(text || '').replace(/,/g, '').match(/\d+(\.\d+)?/g);
		return all ? parseFloat(all[all.length - 1]) : 0;
	};

	// Quantity +/-
	$doc.on('click', '[data-qty-minus], [data-qty-plus]', function () {
		var $input = $(this).closest('[data-qty]').find('input');
		var min = parseInt($input.attr('min'), 10) || 1;
		var max = parseInt($input.attr('max'), 10) || 99;
		var d = $(this).is('[data-qty-plus]') ? 1 : -1;
		$input.val(Math.min(max, Math.max(min, (parseInt($input.val(), 10) || min) + d))).trigger('change');
	});

	// Add to cart: spinner, then "Added", the product image flies to the cart and the
	// counter bumps. The mini cart gets the new line but stays closed.
	var $toast = $('#cartToast');
	var $cartIcon = $('.shop-icon--cart');
	var $miniList = $('.mini-cart__list');
	var $total = $('.shop-icon__total');
	var cartTotal = parsePrice($total.text());

	var cartSource = function ($btn) {
		var $img;
		var $price;
		var $summary = $btn.closest('.product-summary, .quick-view');
		if ($summary.is('.quick-view')) {
			$img = $summary.find('[data-qv-img]');
			$price = $summary.find('[data-qv-price] ins');
		} else if ($summary.length) {
			$img = $('.product-main .swiper-slide-active img, .product-grid-gallery img, .product-gallery img').first();
			$price = $summary.find('.product-price ins');
		} else {
			var $scope = $btn.closest('.product-card, .deal-box, .bundle, tr, .card-s, .el-box');
			$img = $scope.find('img').first();
			$price = $scope.find('.price ins, .product-price ins, td:nth-child(3), strong.text-primary').first();
		}
		var $qty = $btn.closest('form').find('[data-qty] input');
		return { img: $img[0], price: parsePrice($price.first().text()), qty: parseInt($qty.val(), 10) || 1 };
	};

	var flyToCart = function (img, done) {
		if (reduceMotion || !img || !$cartIcon.length) { done(); return; }
		var from = img.getBoundingClientRect();
		var to = $cartIcon[0].getBoundingClientRect();
		if (!from.width || from.bottom < 0 || from.top > window.innerHeight) { done(); return; }
		var size = Math.min(from.width, from.height, 160);
		var x = from.left + (from.width - size) / 2;
		var y = from.top + (from.height - size) / 2;
		var $fly = $('<div class="fly-to-cart" aria-hidden="true"><img alt=""></div>')
			.css({ left: x, top: y, width: size, height: size })
			.appendTo($body);
		$fly.find('img').attr('src', img.currentSrc || img.src);
		$fly[0].offsetWidth; // commit the start position
		// X and Y move on separate elements with different easing, which draws an arc
		$fly.css('transform', 'translate3d(' + (to.left + to.width / 2 - x - size / 2) + 'px,0,0)');
		$fly.find('img').css({ transform: 'translate3d(0,' + (to.top + to.height / 2 - y - size / 2) + 'px,0) scale(.15)', opacity: 0.4 });
		setTimeout(function () { $fly.remove(); done(); }, 700);
	};

	var refreshMiniCount = function () {
		var lines = $miniList.children('.mini-item').length;
		$('#miniCartLabel span').text('(' + lines + ')');
		$('.mini-cart__empty').prop('hidden', lines > 0);
		$miniList.prop('hidden', lines === 0);
		$('.mini-cart__foot, .free-ship').toggle(lines > 0);
	};

	var updateCartUi = function (name, src) {
		$('[data-cart-count]').each(function () {
			var $c = $(this);
			$c.text((parseInt($c.text(), 10) || 0) + src.qty).removeClass('is-bump');
			this.offsetWidth; // restart the bump animation
			$c.addClass('is-bump');
		});
		cartTotal += src.price * src.qty;
		$total.text(money(cartTotal));
		if ($miniList.length) {
			var $li = $('<li class="mini-item is-new"><img width="80" height="80" alt=""><div><span class="mini-item__name"></span>' +
				'<div class="mini-item__row"><span>' + src.qty + ' &times; <strong>' + money(src.price) + '</strong></span>' +
				'<button type="button" class="link-remove" aria-label="Remove item"><i class="bi bi-trash3"></i></button></div></div></li>');
			if (src.img) $li.find('img').attr('src', src.img.currentSrc || src.img.src);
			$li.find('.mini-item__name').text(name);
			$miniList.append($li);
			refreshMiniCount();
			$('.mini-cart__foot strong').text(money(cartTotal));
		}
		if ($toast.length && window.bootstrap) {
			$toast.find('[data-toast-text]').text(name + ' added to your cart');
			window.bootstrap.Toast.getOrCreateInstance($toast[0], { delay: 2500 }).show();
		}
	};

	var addToCart = function ($btn) {
		if ($btn.hasClass('is-loading')) return;
		var name = $btn.attr('data-add-to-cart') || 'Item';
		var src = cartSource($btn);
		if (!$btn.data('label')) $btn.data('label', $btn.html());
		clearTimeout($btn.data('resetTimer'));
		$btn.removeClass('is-added').addClass('is-loading').attr('aria-busy', 'true');
		setTimeout(function () {
			$btn.removeClass('is-loading').removeAttr('aria-busy').addClass('is-added')
				.html('<i class="bi bi-check-lg"></i> Added');
			$btn.data('resetTimer', setTimeout(function () {
				$btn.removeClass('is-added').html($btn.data('label'));
			}, 1600));
			flyToCart(src.img, function () { updateCartUi(name, src); });
		}, 450);
	};

	$doc.on('click', '[data-add-to-cart]', function () {
		if ($(this).closest('[data-cart-form]').length) return;
		addToCart($(this));
	});
	$('[data-cart-form]').on('submit', function (e) {
		e.preventDefault();
		var $b = $(this).find('[data-add-to-cart]').first();
		if ($b.length) addToCart($b);
	});

	// Remove lines from the mini cart
	$miniList.on('click', '.link-remove', function () {
		var $li = $(this).closest('.mini-item').addClass('is-removing');
		setTimeout(function () { $li.remove(); refreshMiniCount(); }, 250);
	});

	// Quick view: fill the shared modal from the product card that was clicked
	var $qv = $('#quickView');
	$doc.on('click', '[data-quick-view]', function () {
		if (!$qv.length || !window.bootstrap) return;
		var $card = $(this).closest('.product-card');
		var name = $card.find('.product-card__name').text();
		$qv.find('[data-qv-img]').attr({ src: $card.find('img').attr('src'), alt: name });
		$qv.find('[data-qv-cat]').text($card.find('.product-card__cat').text());
		$qv.find('[data-qv-name]').text(name);
		$qv.find('[data-qv-rating]').text($card.find('.rating').text());
		$qv.find('[data-qv-price]').html($card.find('.price').html());
		$qv.find('[data-qv-desc]').text($card.attr('data-desc') || '');
		$qv.find('[data-qv-link]').attr('href', $card.find('.product-card__name a').attr('href'));
		$qv.find('[data-qv-add]').attr('data-add-to-cart', name).removeData('label');
		$qv.find('[data-qty] input').val(1);
		window.bootstrap.Modal.getOrCreateInstance($qv[0]).show();
	});

	// Sticky add to cart bar: visible while the main buy form is above the screen
	var $sticky = $('[data-sticky-atc]');
	var mainBuy = $('[data-main-buy]')[0];
	if ($sticky.length && mainBuy && 'IntersectionObserver' in window) {
		new IntersectionObserver(function (entries) {
			var show = !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0;
			$sticky.toggleClass('is-visible', show).attr('aria-hidden', show ? 'false' : 'true');
			$body.toggleClass('has-sticky-atc', show);
			$sticky.find('button').attr('tabindex', show ? '0' : '-1');
		}).observe(mainBuy);
	}

	// Wishlist hearts
	$('[data-wishlist]').on('click', function () {
		var on = !$(this).hasClass('is-active');
		$(this).toggleClass('is-active', on).attr('aria-pressed', on ? 'true' : 'false');
		$('[data-wishlist-count]').each(function () {
			$(this).text(Math.max(0, (parseInt($(this).text(), 10) || 0) + (on ? 1 : -1)));
		});
	});

	// Price range filter label
	$('[data-price-range]').on('input', function () {
		$(this).parent().find('[data-price-output]').text('$' + this.value);
	});

	// Variant labels and price
	$('.variant-group input').on('change', function () {
		$(this).closest('.variant-group').find('[data-variant-label]').text(this.value);
		var price = $(this).attr('data-price');
		if (price) $('[data-variant-price]').text(price);
	});

	// Cart page: row totals, remove, cart totals
	$('[data-cart]').each(function () {
		var $cart = $(this);
		var recalc = function () {
			var sum = 0;
			$cart.find('[data-cart-row][data-price]').each(function () {
				var line = parseFloat($(this).attr('data-price')) * (parseInt($(this).find('input').val(), 10) || 1);
				sum += line;
				$(this).find('[data-row-total]').text(money(line));
			});
			$('[data-cart-subtotal], [data-cart-total]').text(money(sum));
		};
		$cart.on('change', recalc);
		$cart.find('[data-cart-remove]').on('click', function () {
			var $row = $(this).closest('[data-cart-row]').addClass('is-removing');
			setTimeout(function () { $row.remove(); recalc(); }, 300);
		});
	});

	// Checkout: payment methods + validation
	$('[data-pay-methods] .pay-method input').on('change', function () {
		var $method = $(this).closest('.pay-method');
		var $all = $method.closest('[data-pay-methods]').find('.pay-method');
		$all.removeClass('is-active').next('[data-pay-detail]').prop('hidden', true);
		$method.addClass('is-active').next('[data-pay-detail]').prop('hidden', false);
	});
	$('[data-checkout-form]').on('submit', function (e) {
		if (!this.checkValidity()) {
			e.preventDefault();
			$(this).addClass('was-validated').find(':invalid').first().trigger('focus');
		}
	});

	// Countdown: <div data-countdown="2027-03-31T09:00:00"> (a date) or data-countdown="+30d" (days from now, handy for demos)
	$('[data-countdown]').each(function () {
		var $c = $(this);
		var value = $c.attr('data-countdown');
		var rel = /^\+(\d+)d$/.exec(value);
		var end = rel ? Date.now() + rel[1] * 864e5 - 1 : new Date(value).getTime();
		var pad = function (n) { return ('0' + n).slice(-2); };
		var tick = function () {
			var t = Math.max(0, end - Date.now());
			$c.find('[data-days]').text(pad(Math.floor(t / 864e5)));
			$c.find('[data-hours]').text(pad(Math.floor(t / 36e5) % 24));
			$c.find('[data-mins]').text(pad(Math.floor(t / 6e4) % 60));
			$c.find('[data-secs]').text(pad(Math.floor(t / 1e3) % 60));
		};
		tick();
		setInterval(tick, 1000);
	});

	// Price estimate (pricing 2): checkboxes with data-cost
	$('[data-estimate]').each(function () {
		var $form = $(this);
		var update = function () {
			var sum = 0;
			$form.find('[data-cost]:checked').each(function () { sum += parseFloat($(this).attr('data-cost')); });
			$form.find('[data-estimate-total]').text('$' + sum.toLocaleString('en-US'));
		};
		$form.on('change', update);
		update();
	});

	// Tooltips and dismissible alerts
	if (window.bootstrap) {
		$('[data-bs-toggle="tooltip"]').each(function () { new window.bootstrap.Tooltip(this); });
	}
	$('[data-dismiss-parent]').on('click', function () { $(this).parent().remove(); });

	/* 15. Mobile menu, year ----------------------------------------------- */
	var $menu = $('#siteMenu');
	if ($menu.length && window.bootstrap) {
		$menu.find('a[href^="#"]:not([data-bs-toggle])').on('click', function () {
			var oc = window.bootstrap.Offcanvas.getInstance($menu[0]);
			if (oc) oc.hide();
		});
	}

	// Desktop menu: a menu opened with a click closes when the mouse moves to another menu, so two never overlap.
	var $mainNav = $('.main-nav');
	if ($mainNav.length && window.bootstrap && window.matchMedia) {
		var fineHover = window.matchMedia('(min-width: 992px) and (hover: hover) and (pointer: fine)');
		$mainNav.on('mouseenter', '> .nav-item', function () {
			if (!fineHover.matches) return;
			var item = this;
			$mainNav.find('> .dropdown > .dropdown-toggle.show').each(function () {
				if (this.parentNode !== item) window.bootstrap.Dropdown.getOrCreateInstance(this).hide();
			});
		});
		// Mobile menu: bring an opened sub menu's title to the top of the panel, so the list below it is in view.
		$mainNav.on('shown.bs.dropdown', function (e) {
			var toggle = e.target, body = $(toggle).closest('.offcanvas-body')[0];
			if (!body || window.matchMedia('(min-width: 992px)').matches) return;
			// wait a moment: the sub menu that was open before closes after this event and moves everything up
			setTimeout(function () {
				var top = toggle.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 8;
				body.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
			}, 60);
		});
	}

	$('[data-year]').text(new Date().getFullYear());
})(jQuery);

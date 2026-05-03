/* =============================================================================
   2 Tone Autocare & Detailing — site script
   - Lenis smooth scroll bridged to GSAP ticker
   - GSAP ScrollTrigger animations: hero parallax, services, how, portfolio,
     testimonials reveal, about, cta
   - Before/after slider (mouse + touch + keyboard)
   - Testimonial promote-on-click
   - Nav scroll state + hamburger overlay + smooth-scroll anchors
   - Form thank-you toggle (no real submission in V1.0)
   ============================================================================= */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initNav();
    initBeforeAfterSliders();
    initTestimonials();
    initForm();
    initSmoothScrollLinks();
    initTiltCards();

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      initLenisAndGSAP();
      initScrollAnimations();
    } else {
      // GSAP failed to load — show all reveal content immediately
      document.querySelectorAll('[data-reveal] > *, [data-how-step] > *, [data-about-copy] > *')
        .forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
    }
  }

  /* ---------- Lenis + GSAP bridge ------------------------------------------- */
  function initLenisAndGSAP() {
    if (reduceMotion || !window.Lenis) return;

    const lenis = new window.Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    document.documentElement.classList.add('lenis-active');

    lenis.on('scroll', window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    window.gsap.ticker.lagSmoothing(0);
    window.ScrollTrigger.config({ ignoreMobileResize: true });

    // Smooth-scroll anchor links via Lenis
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -60 });
        // Close nav overlay if open
        document.body.classList.remove('nav--open');
        const hb = document.querySelector('[data-hamburger]');
        if (hb) hb.setAttribute('aria-expanded', 'false');
      });
    });

    window.__lenis = lenis;
  }

  /* ---------- Scroll-triggered animations ----------------------------------- */
  function initScrollAnimations() {
    if (reduceMotion) {
      document.querySelectorAll('[data-reveal] > *, [data-how-step] > *, [data-about-copy] > *')
        .forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
      return;
    }

    const gsap = window.gsap;
    const ST = window.ScrollTrigger;

    // Hero parallax (per references/animations/parallax-hero/parallax-hero.tsx):
    // Lenis smooth-scroll + GSAP ScrollTrigger timeline with scrub: 0,
    // start "0% 0%", end "100% 0%", ease: "none". Reference applies
    // yPercent values of 70/55/40/10 to four layered images. Our hero has a
    // single subject layer — treat it as the mid-depth layer at yPercent: 35.
    const heroParallaxRoot = document.querySelector('[data-parallax-layers]');
    if (heroParallaxRoot) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroParallaxRoot,
          start: '0% 0%',
          end: '100% 0%',
          scrub: 0,
        },
      });
      const layers = [{ layer: '1', yPercent: 35 }];
      layers.forEach((layerObj, idx) => {
        tl.to(
          heroParallaxRoot.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`),
          { yPercent: layerObj.yPercent, ease: 'none' },
          idx === 0 ? undefined : '<'
        );
      });
    }

    // Section heads + how-step children + about copy: fade-up reveal
    const revealSelectors = ['[data-reveal]', '[data-how-step]', '[data-about-copy]'];
    revealSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((container) => {
        gsap.to(container.children, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 78%',
            toggleActions: 'play none none none',
          },
        });
      });
    });

    // Service cards: alternating up/down stagger with scrub 1.5
    document.querySelectorAll('[data-service-card]').forEach((card, idx) => {
      const fromY = idx % 2 === 0 ? 50 : -30;
      gsap.fromTo(card,
        { y: fromY, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 95%',
            end: 'top 55%',
            scrub: 1.5,
          },
        }
      );
    });

    // About image subtle parallax
    const aboutImg = document.querySelector('.about__image');
    if (aboutImg) {
      gsap.to(aboutImg, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }

    // Portfolio cards reveal
    gsap.from('[data-ba-card]', {
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.portfolio__grid', start: 'top 80%' },
    });

    // Feature carousel: fade the whole frame in once it enters the viewport
    gsap.from('[data-feature-carousel]', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.testimonials', start: 'top 80%' },
    });

    // CTA glass card reveal
    gsap.from('.cta__form', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#cta', start: 'top 75%' },
    });
  }

  /* ---------- Nav ----------------------------------------------------------- */
  function initNav() {
    const nav = document.querySelector('[data-nav]');
    if (!nav) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (window.scrollY > 60) nav.classList.add('nav--scrolled');
        else nav.classList.remove('nav--scrolled');
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const hb = document.querySelector('[data-hamburger]');
    if (hb) {
      hb.addEventListener('click', () => {
        const isOpen = document.body.classList.toggle('nav--open');
        hb.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const overlay = document.querySelector('[data-nav-overlay]');
        if (overlay) overlay.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      });
    }
  }

  /* ---------- Smooth scroll fallback (when Lenis isn't available) ----------- */
  function initSmoothScrollLinks() {
    if (window.Lenis) return; // Lenis handles it
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 60;
        window.scrollTo({ top, behavior: 'smooth' });
        document.body.classList.remove('nav--open');
      });
    });
  }

  /* ---------- Before/After slider ------------------------------------------- */
  function initBeforeAfterSliders() {
    document.querySelectorAll('[data-ba-slider]').forEach((slider) => {
      const beforeClip = slider.querySelector('.ba-slider__before-clip');
      const divider = slider.querySelector('.ba-slider__divider');
      if (!beforeClip || !divider) return;

      let pos = 50;
      let dragging = false;

      const apply = (p) => {
        pos = Math.max(0, Math.min(100, p));
        beforeClip.style.clipPath = `polygon(0 0, ${pos}% 0, ${pos}% 100%, 0 100%)`;
        divider.style.left = `${pos}%`;
        slider.setAttribute('aria-valuenow', String(Math.round(pos)));
      };

      const fromClientX = (clientX) => {
        const rect = slider.getBoundingClientRect();
        return ((clientX - rect.left) / rect.width) * 100;
      };

      const start = (e) => {
        dragging = true;
        document.body.style.cursor = 'ew-resize';
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        apply(fromClientX(cx));
        e.preventDefault();
      };
      const move = (e) => {
        if (!dragging) return;
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        apply(fromClientX(cx));
      };
      const end = () => {
        dragging = false;
        document.body.style.cursor = '';
      };

      slider.addEventListener('mousedown', start);
      slider.addEventListener('touchstart', start, { passive: false });
      document.addEventListener('mousemove', move);
      document.addEventListener('touchmove', move, { passive: true });
      document.addEventListener('mouseup', end);
      document.addEventListener('touchend', end);
      document.addEventListener('touchcancel', end);

      slider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { apply(pos - 4); e.preventDefault(); }
        else if (e.key === 'ArrowRight') { apply(pos + 4); e.preventDefault(); }
        else if (e.key === 'Home') { apply(0); e.preventDefault(); }
        else if (e.key === 'End') { apply(100); e.preventDefault(); }
      });

      apply(50);
    });
  }

  /* ---------- Testimonials: feature-carousel driver ------------------------ */
  /* Vanilla port of references/animations/feature-carousel/feature-carousel.tsx —
     vertical chip wheel + stacked card carousel. Spring physics replaced with
     CSS transitions; this function drives the index, chip translateY/opacity,
     and per-card data-status (active/prev/next/hidden). */
  function initTestimonials() {
    const root = document.querySelector('[data-feature-carousel]');
    if (!root) return;
    const chips = Array.from(root.querySelectorAll('[data-fc-chip]'));
    const cards = Array.from(root.querySelectorAll('[data-fc-card]'));
    const N = chips.length;
    if (N === 0 || cards.length !== N) return;

    const ITEM_H = 64;            // px between adjacent chips in the wheel
    const AUTO_PLAY_MS = 4500;    // mirrors reference's auto-rotate cadence
    let currentIndex = 0;
    let isPaused = false;
    let timerId = null;

    function wrappedDistance(i) {
      let d = i - currentIndex;
      if (d > N / 2) d -= N;
      if (d < -N / 2) d += N;
      return d;
    }

    function render() {
      chips.forEach((chip, i) => {
        const d = wrappedDistance(i);
        chip.style.transform = `translateY(${d * ITEM_H}px)`;
        chip.style.opacity = String(Math.max(0.05, 1 - Math.abs(d) * 0.25));
        const isActive = i === currentIndex;
        chip.classList.toggle('is-active', isActive);
        chip.setAttribute('aria-selected', isActive ? 'true' : 'false');
        chip.tabIndex = isActive ? 0 : -1;
      });
      cards.forEach((card, i) => {
        const d = wrappedDistance(i);
        let status = 'hidden';
        if (d === 0) status = 'active';
        else if (d === -1) status = 'prev';
        else if (d === 1) status = 'next';
        card.dataset.status = status;
      });
    }

    function goTo(i) {
      currentIndex = ((i % N) + N) % N;
      render();
    }
    function next() { goTo(currentIndex + 1); }

    function start() {
      if (timerId || isPaused || reduceMotion) return;
      timerId = setInterval(next, AUTO_PLAY_MS);
    }
    function stop() {
      if (timerId) { clearInterval(timerId); timerId = null; }
    }

    chips.forEach((chip, i) => {
      chip.addEventListener('click', () => goTo(i));
      chip.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          goTo(currentIndex + 1);
          chips[((currentIndex) % N + N) % N].focus();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          goTo(currentIndex - 1);
          chips[((currentIndex) % N + N) % N].focus();
        }
      });
    });

    // Pause auto-play when the user is interacting with the carousel
    root.addEventListener('pointerenter', () => { isPaused = true; stop(); });
    root.addEventListener('pointerleave', () => { isPaused = false; start(); });
    root.addEventListener('focusin',     () => { isPaused = true; stop(); });
    root.addEventListener('focusout',    () => { isPaused = false; start(); });

    render();
    start();
  }

  /* ---------- CTA form: V1.0 thank-you toggle (no submission) --------------- */
  function initForm() {
    const form = document.querySelector('[data-cta-form]');
    if (!form) return;
    const submit = form.querySelector('[data-cta-submit]');
    const thanks = form.querySelector('[data-cta-thanks]');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Minimal client-side check — required fields handled by `required` attr
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (submit) {
        submit.disabled = true;
        submit.textContent = 'Sending…';
      }
      // V1.0: visual-only success. V1.2: wire to Formspree/EmailJS/Vercel API.
      setTimeout(() => {
        form.reset();
        if (submit) {
          submit.disabled = false;
          submit.textContent = 'Request My Booking →';
        }
        if (thanks) {
          thanks.hidden = false;
          thanks.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          setTimeout(() => { thanks.hidden = true; }, 6000);
        }
      }, 600);
    });
  }

  /* ---------- Tilt card (process steps) ------------------------------------ */
  /* Vanilla port of references/buttons/tilt-card/tilt-card.tsx —
     pointer drives perspective tilt + cursor-tracking spotlight. */
  function initTiltCards() {
    if (reduceMotion) return;
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!supportsHover) return;

    const tiltLimit = 8;
    const scale = 1.025;
    const perspective = 1200;
    const dir = -1; // 'evade' — card tilts away from cursor
    const rest = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)`;

    document.querySelectorAll('[data-tilt-card]').forEach((card) => {
      function onMove(e) {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const xRot = (py - 0.5) * (tiltLimit * 2) * dir;
        const yRot = (px - 0.5) * -(tiltLimit * 2) * dir;
        card.style.transform =
          `perspective(${perspective}px) rotateX(${xRot}deg) rotateY(${yRot}deg) scale3d(${scale},${scale},${scale})`;
        card.style.setProperty('--mx', (px * 100) + '%');
        card.style.setProperty('--my', (py * 100) + '%');
      }
      function onEnter() { card.classList.add('is-hover'); }
      function onLeave() {
        card.classList.remove('is-hover');
        card.style.transform = rest;
      }
      card.addEventListener('pointerenter', onEnter);
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerleave', onLeave);
    });
  }
})();

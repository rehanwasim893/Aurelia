/* ============================================================
   AURELIA™ — Animations Module
   ============================================================ */

const AureliaAnimations = (() => {
  'use strict';

  /* ── Lenis Smooth Scroll ── */
  let lenis;

  function initLenis() {
    if (typeof Lenis === 'undefined') return;
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // GSAP ScrollTrigger sync
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
  }

  /* ── Loading Screen ── */
  function initLoadingScreen() {
    const screen = document.getElementById('loading-screen');
    if (!screen) return;

    setTimeout(() => {
      if (typeof gsap !== 'undefined') {
        gsap.to(screen, {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          onComplete: () => {
            screen.style.display = 'none';
            document.body.style.overflow = '';
            initHeroAnimations();
          }
        });
      } else {
        screen.style.opacity = '0';
        screen.style.transition = 'opacity 0.8s ease';
        setTimeout(() => {
          screen.style.display = 'none';
          initHeroAnimations();
        }, 800);
      }
    }, 1800);
  }

  /* ── Hero Animations ── */
  function initHeroAnimations() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    hero.classList.add('hero-animate', 'loaded');

    if (typeof gsap !== 'undefined') {
      gsap.fromTo('.hero-label',    { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.1, ease: 'power3.out' });
      gsap.fromTo('.hero-title',    { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.0, delay: 0.25, ease: 'power3.out' });
      gsap.fromTo('.hero-subtitle', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.5,  ease: 'power3.out' });
      gsap.fromTo('.hero-cta',      { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.7,  ease: 'power3.out' });
    }
  }

  /* ── Scroll Reveal (IntersectionObserver) ── */
  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Stagger children
    const staggerObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          staggerObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.stagger-children').forEach(el => staggerObs.observe(el));
  }

  /* ── Navbar Behavior ── */
  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const annBar = document.querySelector('.announcement-bar');
    if (!navbar) return;

    let lastScroll = 0;
    let ticking = false;

    function handleScroll() {
      const scrollY = window.scrollY;

      if (scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      // Hide/show announcement bar
      if (annBar) {
        if (scrollY > 100) {
          annBar.style.marginTop = `-${annBar.offsetHeight}px`;
          navbar.classList.remove('announcement-visible');
        } else {
          annBar.style.marginTop = '0';
          navbar.classList.add('announcement-visible');
        }
      }

      lastScroll = scrollY;
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(handleScroll);
        ticking = true;
      }
    }, { passive: true });

    // Initial state
    if (annBar) navbar.classList.add('announcement-visible');
    handleScroll();
  }

  /* ── Scroll Progress Bar ── */
  function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;

    window.addEventListener('scroll', () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / total) * 100;
      bar.style.width = `${progress}%`;
    }, { passive: true });
  }

  /* ── Scroll To Top ── */
  function initScrollTop() {
    const btn = document.querySelector('.scroll-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.5 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  /* ── Custom Cursor ── */
  function initCursor() {
    if (window.matchMedia('(hover: none)').matches) return;

    const cursor   = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    if (!cursor || !follower) return;

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });

    function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top  = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    document.querySelectorAll('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor--hover');
        follower.classList.add('cursor--hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor--hover');
        follower.classList.remove('cursor--hover');
      });
    });
  }

  /* ── Button Ripple ── */
  function initRipple() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn');
      if (!btn) return;

      const rect   = btn.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      const x      = e.clientX - rect.left - size / 2;
      const y      = e.clientY - rect.top  - size / 2;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
      btn.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  }

  /* ── GSAP ScrollTrigger Animations ── */
  function initGSAPAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Parallax hero
    gsap.to('.hero-bg img', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Section headings
    gsap.utils.toArray('.section-heading').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true }
        }
      );
    });

    // Brand stats counter
    gsap.utils.toArray('.count-up').forEach(el => {
      const target = parseInt(el.dataset.target || el.textContent);
      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          let current = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = Math.round(current).toLocaleString() + (el.dataset.suffix || '');
            if (current >= target) clearInterval(timer);
          }, 16);
        }
      });
    });

    // Lookbook parallax cards
    gsap.utils.toArray('.lookbook-slide:nth-child(even)').forEach(el => {
      gsap.fromTo(el, { y: 40 }, {
        y: 0,
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 }
      });
    });
  }

  /* ── Mobile Menu ── */
  function initMobileMenu() {
    const hamburger  = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu  = document.querySelector('.mobile-menu-close');

    if (!hamburger || !mobileMenu) return;

    function openMenu() {
      mobileMenu.classList.add('open');
      document.body.classList.add('menu-open');
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.querySelectorAll('span')[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      hamburger.querySelectorAll('span')[1].style.opacity = '0';
      hamburger.querySelectorAll('span')[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    }

    function closeMenuFn() {
      mobileMenu.classList.remove('open');
      document.body.classList.remove('menu-open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    }

    hamburger.addEventListener('click', () => {
      mobileMenu.classList.contains('open') ? closeMenuFn() : openMenu();
    });

    if (closeMenu) closeMenu.addEventListener('click', closeMenuFn);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenuFn();
    });
  }

  /* ── Announcement Bar Close ── */
  function initAnnouncementBar() {
    const closeBtn = document.querySelector('.announcement-close');
    const bar = document.querySelector('.announcement-bar');
    const navbar = document.querySelector('.navbar');

    if (closeBtn && bar) {
      closeBtn.addEventListener('click', () => {
        bar.style.transition = 'max-height 0.4s ease, padding 0.4s ease, opacity 0.3s ease';
        bar.style.maxHeight = '0';
        bar.style.padding = '0';
        bar.style.opacity = '0';
        bar.style.overflow = 'hidden';
        if (navbar) navbar.classList.remove('announcement-visible');
      });
    }
  }

  /* ── Image Reveal (lazy) ── */
  function initImageReveal() {
    const imgs = document.querySelectorAll('.img-reveal');
    if (!imgs.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    imgs.forEach(el => observer.observe(el));
  }

  /* ── Main Init ── */
  function init() {
    initLoadingScreen();
    initNavbar();
    initScrollProgress();
    initScrollTop();
    initMobileMenu();
    initAnnouncementBar();
    initRipple();
    initScrollReveal();
    initImageReveal();

    // Deferred: heavy stuff after load
    window.addEventListener('load', () => {
      initLenis();
      initGSAPAnimations();
      initCursor();
    });
  }

  return { init, initScrollReveal, initHeroAnimations };
})();

window.AureliaAnimations = AureliaAnimations;

(() => {
  'use strict';

  const body = document.body;
  const header = document.getElementById('siteHeader');
  const progress = document.querySelector('.scroll-progress');
  const backToTop = document.getElementById('backToTop');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Header, scroll progress, back to top
     ------------------------------------------------------------------------ */
  let scrollTicking = false;

  const updateScrollUI = () => {
    const y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(y / max, 1) : 0;
      progress.style.width = `${ratio * 100}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle('is-visible', y > 700);
    }

    scrollTicking = false;
  };

  const requestScrollUI = () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollUI);
      scrollTicking = true;
    }
  };

  window.addEventListener('scroll', requestScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ------------------------------------------------------------------------
     Active navigation link
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav a'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  if ('IntersectionObserver' in window && navLinks.length && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const target = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === target;
          link.classList.toggle('is-active', isActive);
          if (isActive) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  if (menuToggle && mobileMenu) {
    const menuLinks = Array.from(mobileMenu.querySelectorAll('a'));
    let lastFocused = null;

    const openMenu = () => {
      lastFocused = document.activeElement;
      mobileMenu.classList.add('is-open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Đóng menu');
      body.classList.add('menu-open');
      body.style.overflow = 'hidden';

      const firstFocusable = mobileMenu.querySelector('a, button');
      if (firstFocusable) {
        window.setTimeout(() => firstFocusable.focus({ preventScroll: true }), 80);
      }
    };

    const closeMenu = (restoreFocus = true) => {
      if (!mobileMenu.classList.contains('is-open')) return;

      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Mở menu');
      body.classList.remove('menu-open');
      body.style.overflow = '';

      if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus({ preventScroll: true });
      }
    };

    menuToggle.addEventListener('click', () => {
      if (mobileMenu.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menuLinks.forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (!mobileMenu.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = Array.from(mobileMenu.querySelectorAll('a[href], button:not([disabled])'))
        .filter((element) => element.offsetParent !== null);

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && mobileMenu.classList.contains('is-open')) {
        closeMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Subtle portrait parallax
     ------------------------------------------------------------------------ */
  const portrait = document.querySelector('.portrait-wrap');

  if (portrait && !prefersReduced) {
    let parallaxTicking = false;

    const updateParallax = () => {
      const rect = portrait.getBoundingClientRect();

      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const shift = Math.max(-1, Math.min(1, offset)) * -12;
        portrait.style.setProperty('--parallax', `${shift.toFixed(1)}px`);
      }

      parallaxTicking = false;
    };

    const requestParallax = () => {
      if (!parallaxTicking) {
        window.requestAnimationFrame(updateParallax);
        parallaxTicking = true;
      }
    };

    window.addEventListener('scroll', requestParallax, { passive: true });
    updateParallax();
  }

  /* ------------------------------------------------------------------------
     Year
     ------------------------------------------------------------------------ */
  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();

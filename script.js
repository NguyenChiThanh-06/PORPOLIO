/**
 * Portfolio — Nguyễn Chí Thành
 * Small interactions: sticky header, mobile nav, scroll reveal, active nav link.
 */
(() => {
  'use strict';

  // Mark that JS is available so reveal animations can safely hide content first.
  document.documentElement.classList.add('js');

  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));

  // ---------- Header scroll state ----------
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Mobile nav ----------
  const closeNav = () => {
    if (!toggle || !nav) return;
    toggle.classList.remove('active');
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Mở menu');
    document.body.classList.remove('nav-open');
  };

  const openNav = () => {
    if (!toggle || !nav) return;
    toggle.classList.add('active');
    nav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Đóng menu');
    document.body.classList.add('nav-open');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');
      if (isOpen) closeNav();
      else openNav();
    });

    // Close when a nav link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeNav();
      });
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('open')) return;
      const target = e.target;
      if (header && !header.contains(target)) closeNav();
    });

    // Reset on resize to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 860) closeNav();
      }, 100);
    });
  }

  // ---------- Smooth in-page anchor focus (accessibility) ----------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      // Let native scroll happen, but move focus for keyboard users
      window.setTimeout(() => {
        if (!target.hasAttribute('tabindex')) {
          target.setAttribute('tabindex', '-1');
        }
        try {
          target.focus({ preventScroll: true });
        } catch (_) {
          target.focus();
        }
      }, 350);
    });
  });

  // ---------- Active nav link on scroll ----------
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const setActiveLink = () => {
    const offset = 140;
    let currentId = '';
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        currentId = section.id;
        break;
      }
    }
    // fallback: if near bottom, activate contact
    if (!currentId && window.innerHeight + window.scrollY >= document.body.offsetHeight - 60) {
      const last = sections[sections.length - 1];
      if (last) currentId = last.id;
    }
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const isMatch = href === '#' + currentId;
      link.classList.toggle('active', isMatch);
    });
  };
  window.addEventListener('scroll', setActiveLink, { passive: true });
  window.addEventListener('load', setActiveLink);
  setActiveLink();

  // ---------- Reveal on scroll ----------
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const show = (el) => el.classList.add('is-visible');

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(show);
    return;
  }

  // Stagger within the same parent for a nicer feel
  const groups = new Map();
  revealItems.forEach((el) => {
    const parent = el.parentElement || document.body;
    const index = groups.get(parent) || 0;
    el.style.transitionDelay = Math.min(index * 80, 320) + 'ms';
    groups.set(parent, index + 1);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealItems.forEach((el) => observer.observe(el));
})();

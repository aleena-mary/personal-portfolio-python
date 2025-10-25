/*
  Interactions and animations
  - Theme toggle with localStorage + prefers-color-scheme
  - Smooth scroll for nav links
  - IntersectionObserver reveal effects
  - Typewriter effect for hero subtitle
  - Animate skill bars on reveal
  - Demo-only contact form handler
*/

(function () {
  const doc = document;

  // Theme handling
  const themeToggle = doc.getElementById('themeToggle');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const storedTheme = localStorage.getItem('theme');

  function setTheme(mode) {
    // mode: 'dark' | 'light'
    document.documentElement.setAttribute('data-theme', mode);
    localStorage.setItem('theme', mode);
  }

  // Initialize theme: stored -> system -> dark
  const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');
  setTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Mobile nav toggle
  const navToggle = doc.getElementById('navToggle');
  const navLinks = doc.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open');
    });
  }

  // Smooth scroll for anchor links (enhances CSS scroll-behavior)
  doc.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const targetId = a.getAttribute('href');
      const el = doc.querySelector(targetId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile nav after selection
        if (navLinks && navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          navToggle?.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // IntersectionObserver for reveal animations
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          // Animate skill bars when skills section is visible
          if (entry.target.id === 'skills') {
            animateSkillBars();
          }

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    doc.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  } else {
    // Fallback: make everything visible
    doc.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
    animateSkillBars();
  }

  function animateSkillBars() {
    doc.querySelectorAll('.bar-fill').forEach((bar) => {
      const level = Number(bar.getAttribute('data-level')) || 0;
      // Clamp level between 0 and 100
      const pct = Math.max(0, Math.min(level, 100));
      bar.style.width = pct + '%';
      bar.setAttribute('aria-valuenow', String(pct));
    });
  }

  // Typewriter effect
  const typedEl = doc.getElementById('typedText');
  const phrases = [
    'Developer',
    'Designer',
    'Learner'
  ];
  const typeDelay = 90; // ms per character
  const eraseDelay = 50;
  const nextDelay = 1100; // before start erasing
  let phraseIdx = 0;
  let charIdx = 0;
  let typing = true;

  function tick() {
    if (!typedEl) return;

    const current = phrases[phraseIdx];

    if (typing) {
      typedEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        typing = false;
        setTimeout(tick, nextDelay);
        return;
      }
      setTimeout(tick, typeDelay);
    } else {
      typedEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        typing = true;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
      setTimeout(tick, eraseDelay);
    }
  }
  // Respect reduced motion: no typewriter
  if (!prefersReducedMotion) tick();

  // Footer year
  const yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Contact form (demo only)
  const form = doc.getElementById('contactForm');
  const formNote = doc.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const message = String(fd.get('message') || '').trim();

      if (!name || !email || !message) {
        if (formNote) formNote.textContent = 'Please fill out all fields.';
        return;
      }
      if (formNote) formNote.textContent = 'Thanks! This form is a demo and is not wired to a backend.';
      form.reset();
    });
  }
})();

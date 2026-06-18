'use strict';

/* ================================================================
   DOM REFERENCES
   ================================================================ */
const navbar     = document.getElementById('navbar');
const hamburger  = document.getElementById('hamburger');
const navMenu    = document.getElementById('nav-menu');
const scrollTopBtn = document.getElementById('scroll-top');
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-link[data-section]');
const revealEls  = document.querySelectorAll('.reveal');

/* ================================================================
   NAVBAR — glass effect on scroll
   ================================================================ */
function handleNavbarScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });

/* ================================================================
   HAMBURGER MENU
   ================================================================ */
function setMenuOpen(open) {
  hamburger.classList.toggle('open', open);
  navMenu.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => setMenuOpen(!navMenu.classList.contains('open')));

// Close when a nav link is clicked
navMenu.addEventListener('click', (e) => {
  if (e.target.classList.contains('nav-link')) {
    setMenuOpen(false);
  }
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (
    navMenu.classList.contains('open') &&
    !navMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    setMenuOpen(false);
  }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    setMenuOpen(false);
  }
});

/* ================================================================
   ACTIVE SECTION HIGHLIGHTING
   Uses IntersectionObserver — whichever section overlaps the
   middle 30% of the viewport wins the "active" state.
   ================================================================ */
const activeSectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  },
  {
    rootMargin: '-35% 0px -55% 0px',
    threshold: 0,
  }
);

sections.forEach((section) => activeSectionObserver.observe(section));

/* ================================================================
   SCROLL-TO-TOP BUTTON
   ================================================================ */
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ================================================================
   ENTRANCE ANIMATIONS (IntersectionObserver)
   Adds .visible to .reveal elements as they enter the viewport.
   Hero children get staggered delays; everything else fires at
   threshold 0.12 with a slight bottom margin offset.
   ================================================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // fire once
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -48px 0px',
  }
);

// Hero reveals — stagger by index
const heroReveals = document.querySelectorAll('.hero-content .reveal');
heroReveals.forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.13}s`;
  revealObserver.observe(el);
});

// All other reveals — stagger siblings within the same parent
revealEls.forEach((el) => {
  // Skip hero (already handled above)
  if (el.closest('.hero-content')) return;

  // Calculate sibling index for stagger
  const siblings = Array.from(el.parentElement.querySelectorAll('.reveal'));
  const idx = siblings.indexOf(el);
  if (idx > 0) {
    el.style.transitionDelay = `${idx * 0.1}s`;
  }

  revealObserver.observe(el);
});

/* ================================================================
   CONTACT FORM — demo submit handler
   ================================================================ */
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.textContent;

  btn.textContent = '✓ Message Sent!';
  btn.style.background = 'linear-gradient(135deg, #059669, #047857)';
  btn.style.boxShadow  = '0 4px 20px rgba(5, 150, 105, 0.4)';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent  = originalText;
    btn.style.background = '';
    btn.style.boxShadow  = '';
    btn.disabled = false;
    contactForm.reset();
  }, 3000);
});

/* ================================================================
   SMOOTH SCROLL — polyfill for browsers that ignore
   html { scroll-behavior: smooth } on anchor clicks
   ================================================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

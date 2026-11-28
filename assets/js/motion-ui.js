/**
 * Motion UI Micro-Interactions Module (motion.dev v12 ESM)
 * Tactile spring hover, press feedback, magnetic CTA physics, and inView choreography.
 */
import { animate, hover, press, inView, stagger } from 'https://cdn.jsdelivr.net/npm/motion@12/+esm';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

if (!prefersReducedMotion) {
  document.documentElement.dataset.motionReady = 'true';
  initMotionHoverAndPress();
  initMagneticButtons();
  initInViewSpringReveals();
}

function initMotionHoverAndPress() {
  // Tactile spring press micro-interaction on buttons and filter tabs
  press('.btn-atelier-primary, .btn-atelier-secondary, .btn-atelier-ghost, .glass-tab-btn', (element) => {
    animate(element, { scale: 0.96 }, { type: 'spring', stiffness: 520, damping: 28 });
    return () => {
      animate(element, { scale: 1 }, { type: 'spring', stiffness: 420, damping: 24 });
    };
  });

  // Spring lift micro-interaction on Atelier cards
  hover('[data-motion-card]', (element) => {
    animate(element, { y: -4 }, { type: 'spring', stiffness: 360, damping: 26 });
    return () => {
      animate(element, { y: 0 }, { type: 'spring', stiffness: 320, damping: 28 });
    };
  });

  // Micro spring pop on skill tag pills
  hover('.interactive-pill', (element) => {
    animate(element, { y: -2, scale: 1.03 }, { type: 'spring', stiffness: 450, damping: 24 });
    return () => {
      animate(element, { y: 0, scale: 1 }, { type: 'spring', stiffness: 400, damping: 26 });
    };
  });
}

function initMagneticButtons() {
  if (!hasFinePointer) return;

  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      animate(el, { x: offsetX, y: offsetY }, { type: 'spring', stiffness: 420, damping: 24 });
    });

    el.addEventListener('pointerleave', () => {
      animate(el, { x: 0, y: 0 }, { type: 'spring', stiffness: 350, damping: 20 });
    });
  });
}

function initInViewSpringReveals() {
  // Staggered Motion spring settle on Tech Stack & Contact grids
  inView(
    '#keahlian .skills-grid, #kontak .contact-cards-grid',
    (element) => {
      const cards = element.querySelectorAll('[data-motion-card]');
      if (!cards.length) return;
      animate(
        cards,
        { y: [18, 0], scale: [0.985, 1] },
        { duration: 0.55, delay: stagger(0.06), easing: [0.16, 1, 0.3, 1] }
      );
    },
    { amount: 0.15 }
  );
}

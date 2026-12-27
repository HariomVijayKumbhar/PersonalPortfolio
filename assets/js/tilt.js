/**
 * ============================================================================
 * PORTFOLIO 3D - TILT & GLARE EFFECT (tilt.js)
 * Clean, Vanilla JavaScript CSS 3D Tilt with Dynamic Glare Overlay
 * Features: True Perspective Pitch/Roll, Dynamic Glare Reflection,
 * Touch Alternatives, and Accessibility Motion Respect.
 * ============================================================================
 */

import { prefersReducedMotion } from './main.js';

export function initTiltCards() {
  // Disable 3D tilt if user requested reduced motion
  if (prefersReducedMotion()) return;

  // On touch devices (no hover capability), skip tilt to prevent touch scroll interference
  const isTouchDevice = window.matchMedia('(hover: none)').matches || 'ontouchstart' in window;
  if (isTouchDevice) return;

  const cards = document.querySelectorAll('.project-card');

  cards.forEach((card) => {
    // Add glare element if not already present
    let glare = card.querySelector('.project-card__glare');
    if (!glare) {
      glare = document.createElement('div');
      glare.className = 'project-card__glare';
      card.appendChild(glare);
    }

    const maxTilt = 12; // Maximum tilt angle in degrees

    function onMouseMove(e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt degrees
      const rotateX = -((y - centerY) / centerY) * maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      // Apply 3D transform with depth pop
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px)`;

      // Position glare reflection directly under cursor
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      glare.style.opacity = '1';
      glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.22) 0%, transparent 65%)`;
    }

    function onMouseLeave() {
      // Smooth reset to neutral
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      card.style.transition = 'transform 0.4s ease, border-color 0.25s ease, box-shadow 0.25s ease';
      glare.style.opacity = '0';

      setTimeout(() => {
        card.style.transition = '';
      }, 400);
    }

    function onMouseEnter() {
      card.style.transition = 'none';
    }

    card.addEventListener('mouseenter', onMouseEnter);
    card.addEventListener('mousemove', onMouseMove);
    card.addEventListener('mouseleave', onMouseLeave);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTiltCards);
} else {
  initTiltCards();
}


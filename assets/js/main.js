/**
 * ============================================================================
 * PORTFOLIO 3D - MAIN MODULE (main.js)
 * Clean, Beginner-Readable Vanilla JavaScript (ES6+ Module)
 * Handles: Theme Toggle, Mobile Navigation, Scroll Reveals, Active Nav Links,
 * Preloader, Back-to-Top, and WebGL Utility Detectors.
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. UTILITY FUNCTIONS (Exported for 3D modules)
// ----------------------------------------------------------------------------

/**
 * Checks if the current browser environment supports WebGL.
 * Falls back gracefully to CSS gradient styling if false.
 * @returns {boolean}
 */
export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
}

/**
 * Checks if the user prefers reduced motion (accessibility).
 * @returns {boolean}
 */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Connects page tab visibility and off-screen intersection observation
 * to safely pause Three.js animation loops when not in view (Saves CPU/Battery).
 * @param {HTMLElement} element - Canvas container element
 * @param {Function} onVisible - Callback to resume animation
 * @param {Function} onHidden - Callback to pause animation
 */
export function setupVisibilityObserver(element, onVisible, onHidden) {
  let isIntersecting = true;
  let isTabVisible = !document.hidden;

  const updateState = () => {
    if (isIntersecting && isTabVisible) {
      onVisible();
    } else {
      onHidden();
    }
  };

  // Tab focus/visibility change
  document.addEventListener('visibilitychange', () => {
    isTabVisible = !document.hidden;
    updateState();
  });

  // Off-screen viewport intersection
  if ('IntersectionObserver' in window && element) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isIntersecting = entry.isIntersecting;
          updateState();
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(element);
  }
}

// ----------------------------------------------------------------------------
// 2. THEME CONTROLLER (Dark / Light Theme with localStorage)
// ----------------------------------------------------------------------------
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('portfolio-theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

  // Set initial theme
  const initialTheme = storedTheme || (systemPrefersLight ? 'light' : 'dark');
  applyTheme(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  // Dispatch custom event so Three.js scenes can update background/fog colors dynamically
  window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
}

// ----------------------------------------------------------------------------
// 3. MOBILE NAVIGATION DRAWER
// ----------------------------------------------------------------------------
function initMobileNav() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-nav-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav__link');

  if (!menuToggle || !mobileNav || !mobileOverlay) return;

  function openMenu() {
    menuToggle.setAttribute('aria-expanded', 'true');
    mobileNav.setAttribute('aria-hidden', 'false');
    mobileOverlay.classList.add('is-active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    if (mobileLinks.length) {
      setTimeout(() => mobileLinks[0].focus(), 50);
    }
  }

  function closeMenu(restoreFocus = false) {
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileOverlay.classList.remove('is-active');
    document.body.style.overflow = '';
    if (restoreFocus) {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeMenu(true);
    } else {
      openMenu();
    }
  });

  mobileOverlay.addEventListener('click', () => closeMenu(true));

  // Close when pressing the Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu(true);
    }
  });

  // Close when tapping any navigation link
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => closeMenu(false));
  });

  // Trap Tab focus inside open mobile drawer
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || menuToggle.getAttribute('aria-expanded') !== 'true') return;
    const focusables = [menuToggle, ...Array.from(mobileLinks)];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

// ----------------------------------------------------------------------------
// 3B. SCROLLED HEADER ELEVATION
// ----------------------------------------------------------------------------
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

// ----------------------------------------------------------------------------
// 4. ACTIVE NAVIGATION LINK HIGHLIGHTER
// ----------------------------------------------------------------------------
function initActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav__link, .mobile-nav__link');

  navLinks.forEach((link) => {
    const linkHref = link.getAttribute('href');
    if (
      linkHref === currentPath ||
      (currentPath === '' && linkHref === 'index.html') ||
      (currentPath === '/' && linkHref === 'index.html')
    ) {
      link.classList.add('nav__link--active', 'mobile-nav__link--active');
    } else {
      link.classList.remove('nav__link--active', 'mobile-nav__link--active');
    }
  });
}

// ----------------------------------------------------------------------------
// 5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
// ----------------------------------------------------------------------------
function initScrollReveal() {
  if (prefersReducedMotion()) {
    // Reveal all elements immediately if reduced motion is requested
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      el.classList.add('is-revealed');
    });
    return;
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback for very old browsers without IntersectionObserver
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      el.classList.add('is-revealed');
    });
  }
}

// ----------------------------------------------------------------------------
// 6. PRELOADER & LOADING BAR
// ----------------------------------------------------------------------------
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('preloader-progress');

  if (!preloader) return;

  if (prefersReducedMotion()) {
    if (progressBar) progressBar.style.width = '100%';
    preloader.classList.add('is-loaded');
    return;
  }

  let progress = 20;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 25) + 15;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (progressBar) progressBar.style.width = '100%';

      setTimeout(() => {
        preloader.classList.add('is-loaded');
      }, 300);
    } else {
      if (progressBar) progressBar.style.width = `${progress}%`;
    }
  }, 100);

  // Failsafe on window load
  window.addEventListener('load', () => {
    clearInterval(interval);
    if (progressBar) progressBar.style.width = '100%';
    setTimeout(() => {
      preloader.classList.add('is-loaded');
    }, 250);
  });
}

// ----------------------------------------------------------------------------
// 7. BACK TO TOP BUTTON
// ----------------------------------------------------------------------------
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    },
    { passive: true }
  );

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  });
}

// ----------------------------------------------------------------------------
// 8. ANIMATED STAT COUNTERS
// ----------------------------------------------------------------------------
function initStatCounters() {
  const statElements = document.querySelectorAll('[data-counter-target]');
  if (!statElements.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    statElements.forEach((el) => {
      const target = el.getAttribute('data-counter-target');
      const suffix = el.getAttribute('data-counter-suffix') || '';
      el.textContent = target + suffix;
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-counter-target'), 10);
        const suffix = el.getAttribute('data-counter-suffix') || '';
        const duration = 1200;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out cubic
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          const currentVal = Math.round(easeProgress * target);
          el.textContent = currentVal + (progress >= 1 ? suffix : '');

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          }
        }

        requestAnimationFrame(updateCounter);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  statElements.forEach((el) => observer.observe(el));
}

// ----------------------------------------------------------------------------
// 9. INITIALIZE EVERYTHING ON DOM CONTENT LOADED
// ----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHeaderScroll();
  initMobileNav();
  initActiveNav();
  initScrollReveal();
  initPreloader();
  initBackToTop();
  initStatCounters();
});


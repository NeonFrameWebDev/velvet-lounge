/* Velvet Lounge -- main.js
   Handles: loader, nav scroll state, mobile drawer, hero parallax, scroll reveal
*/

/* ---- Loader ---- */
const loader = document.getElementById('loader');
const loaderLogo = loader && loader.querySelector('.loader__logo');

if (loader && loaderLogo) {
  // Logo fades in at 0.4s
  setTimeout(() => {
    loaderLogo.classList.add('is-visible');
  }, 400);

  // Full loader fades out at 1.2s
  setTimeout(() => {
    loader.classList.add('is-hidden');
    // Remove from DOM after transition completes
    loader.addEventListener('transitionend', () => loader.remove(), { once: true });
  }, 1200);
}

/* ---- Nav: scroll state ---- */
const nav = document.getElementById('nav');

const updateNav = () => {
  if (window.scrollY > 40) {
    nav.classList.add('is-scrolled');
  } else {
    nav.classList.remove('is-scrolled');
  }
};
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ---- Mobile drawer ---- */
const burger = document.getElementById('navBurger');
const drawer = document.getElementById('navDrawer');
const drawerClose = document.getElementById('navDrawerClose');
const overlay = document.getElementById('navOverlay');

const openDrawer = () => {
  drawer.classList.add('is-open');
  overlay.classList.add('is-active');
  drawer.setAttribute('aria-hidden', 'false');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
};

const closeDrawer = () => {
  drawer.classList.remove('is-open');
  overlay.classList.remove('is-active');
  drawer.setAttribute('aria-hidden', 'true');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
};

if (burger) burger.addEventListener('click', openDrawer);
if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
if (overlay) overlay.addEventListener('click', closeDrawer);

// Close drawer when a link is clicked
drawer && drawer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeDrawer);
});

/* ---- Hero parallax (0.4x) ---- */
const heroBg = document.getElementById('heroBg');

if (heroBg) {
  const handleParallax = () => {
    const scrollY = window.scrollY;
    const heroHeight = document.getElementById('hero').offsetHeight;
    // Only apply while hero is in view
    if (scrollY < heroHeight * 1.5) {
      heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
    }
  };
  window.addEventListener('scroll', handleParallax, { passive: true });
}

/* ---- Scroll reveal (IntersectionObserver) ---- */
const rises = document.querySelectorAll('.rise');

if ('IntersectionObserver' in window && rises.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  rises.forEach(el => revealObserver.observe(el));
} else {
  // Fallback: show all immediately
  rises.forEach(el => el.classList.add('is-visible'));
}

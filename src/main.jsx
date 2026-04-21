import React from 'react';
import { createRoot } from 'react-dom/client';
import Lenis from 'lenis';
import App from './App';
import './index.css';

const initSmoothScroll = () => {
  if (typeof window === 'undefined') {
    return () => {};
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {};
  }

  try {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      touchMultiplier: 1.2,
      wheelMultiplier: 0.9,
      lerp: 0.08,
    });

    let rafId = 0;

    const onAnimationFrame = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(onAnimationFrame);
    };

    rafId = window.requestAnimationFrame(onAnimationFrame);

    const onAnchorClick = (event) => {
      const target = event.target.closest('a[href^="#"]');
      if (!target) return;

      const hash = target.getAttribute('href');
      if (!hash || hash.length < 2) return;

      const section = document.querySelector(hash);
      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section, {
        offset: -24,
        duration: 1.1,
      });
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  } catch (error) {
    console.error('Smooth scroll initialization failed:', error);
    return () => {};
  }
};

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to mount app: missing root element with id="root".');
}

const disposeSmoothScroll = initSmoothScroll();
window.addEventListener('beforeunload', disposeSmoothScroll, { once: true });

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
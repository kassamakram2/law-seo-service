'use client';

import { useEffect } from 'react';
import { ABOUT_MARKUP } from './aboutMarkup';
import './about.css';

export default function AboutPageContent() {
  useEffect(() => {
    const page = document.querySelector('.about-page');
    if (!page) return undefined;

    const cleanups = [];
    const revealItems = page.querySelectorAll('.reveal, .stagger');

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.13 },
      );
      revealItems.forEach((element) => revealObserver.observe(element));
      cleanups.push(() => revealObserver.disconnect());
    } else {
      revealItems.forEach((element) => element.classList.add('in'));
    }

    const images = page.querySelectorAll('img[data-fallback-src]');
    images.forEach((image) => {
      const handleError = () => {
        if (image.dataset.fallbackAttempted) return;
        image.dataset.fallbackAttempted = 'true';
        image.src = image.dataset.fallbackSrc;
      };
      image.addEventListener('error', handleError);
      cleanups.push(() => image.removeEventListener('error', handleError));
    });

    const stats = page.querySelector('.stat-grid');
    if (stats && 'IntersectionObserver' in window) {
      const statObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.querySelectorAll('[data-count]').forEach((counter) => {
              const target = Number(counter.dataset.count);
              const suffix = counter.dataset.suffix || '';
              const start = performance.now();
              let frameId;
              const tick = (now) => {
                const progress = Math.min((now - start) / 900, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                counter.textContent = `${Math.round(target * eased)}${suffix}`;
                if (progress < 1) frameId = window.requestAnimationFrame(tick);
              };
              frameId = window.requestAnimationFrame(tick);
              cleanups.push(() => window.cancelAnimationFrame(frameId));
            });
            statObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.35 },
      );
      statObserver.observe(stats);
      cleanups.push(() => statObserver.disconnect());
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return <div className="about-page" dangerouslySetInnerHTML={{ __html: ABOUT_MARKUP }} />;
}

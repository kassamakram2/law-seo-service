'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

function normalizePath(path) {
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  section.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}

export default function SectionNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const pendingTarget = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const link = event.target.closest('a[href]');
      if (
        !link ||
        (link.target && link.target.toLowerCase() !== '_self') ||
        link.hasAttribute('download') ||
        link.relList.contains('external')
      ) {
        return;
      }

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || !destination.hash) {
        return;
      }

      const targetId = decodeURIComponent(destination.hash.slice(1));
      if (!targetId) return;

      event.preventDefault();

      if (
        normalizePath(destination.pathname) ===
        normalizePath(window.location.pathname)
      ) {
        scrollToSection(targetId);
        return;
      }

      pendingTarget.current = {
        id: targetId,
        pathname: destination.pathname,
      };
      router.push(`${destination.pathname}${destination.search}`, {
        scroll: false,
      });
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [router]);

  useEffect(() => {
    const pending = pendingTarget.current;
    if (
      !pending ||
      normalizePath(pending.pathname) !== normalizePath(pathname)
    ) {
      return;
    }

    pendingTarget.current = null;
    const frameId = window.requestAnimationFrame(() => {
      scrollToSection(pending.id);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  return null;
}

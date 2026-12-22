"use client";

import { useEffect } from "react";
import { TERMS_MARKUP } from "./termsMarkup";
import "./terms.css";

export default function TermsPageContent() {
  useEffect(() => {
    const page = document.querySelector(".terms-page");
    if (!page) return undefined;

    const cleanups = [];
    const progress = page.querySelector("#progress");

    if (progress) {
      const updateProgress = () => {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const percentage =
          maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
        progress.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
      };

      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
      cleanups.push(() => window.removeEventListener("scroll", updateProgress));
    }

    const indexLinks = Array.from(page.querySelectorAll(".index-strip a"));
    const indexedSections = indexLinks
      .map((link) => {
        const target = link.getAttribute("href");
        return target ? page.querySelector(target) : null;
      })
      .filter((section) => section instanceof HTMLElement);

    if ("IntersectionObserver" in window && indexedSections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            indexLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`,
              );
            });
          });
        },
        { rootMargin: "-28% 0px -60% 0px", threshold: 0 },
      );
      indexedSections.forEach((section) => observer.observe(section));
      cleanups.push(() => observer.disconnect());
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <div
      className="terms-page"
      dangerouslySetInnerHTML={{ __html: TERMS_MARKUP }}
    />
  );
}

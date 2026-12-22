"use client";

import { useEffect } from "react";
import { FAMILY_LAW_MARKUP } from "./familyLawMarkup";
import "./family-law.css";

export default function FamilyLawPageContent() {
  useEffect(() => {
    const page = document.querySelector(".family-law-page");
    if (!page) return undefined;

    const cleanups = [];
    const revealItems = page.querySelectorAll(".reveal, .stagger");

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12 },
      );
      revealItems.forEach((element) => observer.observe(element));
      cleanups.push(() => observer.disconnect());
    } else {
      revealItems.forEach((element) => element.classList.add("in"));
    }

    page.querySelectorAll("img[data-fallback-src]").forEach((image) => {
      const handleError = () => {
        if (image.dataset.fallbackAttempted) return;
        image.dataset.fallbackAttempted = "true";
        image.src = image.dataset.fallbackSrc;
      };
      image.addEventListener("error", handleError);
      cleanups.push(() => image.removeEventListener("error", handleError));
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <div
      className="family-law-page"
      dangerouslySetInnerHTML={{ __html: FAMILY_LAW_MARKUP }}
    />
  );
}

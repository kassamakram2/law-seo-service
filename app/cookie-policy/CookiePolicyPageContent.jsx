"use client";

import { useEffect } from "react";
import { COOKIE_POLICY_MARKUP } from "./cookiePolicyMarkup";
import "./cookie-policy.css";

export default function CookiePolicyPageContent() {
  useEffect(() => {
    const page = document.querySelector(".cookie-policy-page");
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

    const optionalSwitches = Array.from(
      page.querySelectorAll(".switch.opt"),
    );
    const setOptionalSwitches = (enabled) => {
      optionalSwitches.forEach((button) => {
        button.classList.toggle("on", enabled);
        button.setAttribute("aria-pressed", String(enabled));
      });
    };

    optionalSwitches.forEach((button) => {
      const category = button.parentElement?.querySelector("strong")?.textContent;
      if (category) button.setAttribute("aria-label", `${category} preference`);
      button.setAttribute("aria-pressed", String(button.classList.contains("on")));

      const toggleSwitch = () => {
        const enabled = button.classList.toggle("on");
        button.setAttribute("aria-pressed", String(enabled));
      };
      button.addEventListener("click", toggleSwitch);
      cleanups.push(() => button.removeEventListener("click", toggleSwitch));
    });

    const acceptAll = page.querySelector("#acceptAll");
    const rejectAll = page.querySelector("#rejectAll");
    const accept = () => setOptionalSwitches(true);
    const reject = () => setOptionalSwitches(false);
    acceptAll?.addEventListener("click", accept);
    rejectAll?.addEventListener("click", reject);
    if (acceptAll) cleanups.push(() => acceptAll.removeEventListener("click", accept));
    if (rejectAll) cleanups.push(() => rejectAll.removeEventListener("click", reject));

    const preferencesPanel = page.querySelector("#prefPanel");
    const reviewPreferences = page.querySelector("#reviewPrefs");
    const openPreferences = page.querySelector("#cookieFab");
    const scrollToPreferences = () =>
      preferencesPanel?.scrollIntoView({ behavior: "smooth", block: "center" });
    const scrollToPreferenceSection = () =>
      page
        .querySelector("#preferences")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });

    reviewPreferences?.addEventListener("click", scrollToPreferences);
    openPreferences?.addEventListener("click", scrollToPreferenceSection);
    if (reviewPreferences) {
      cleanups.push(() =>
        reviewPreferences.removeEventListener("click", scrollToPreferences),
      );
    }
    if (openPreferences) {
      cleanups.push(() =>
        openPreferences.removeEventListener(
          "click",
          scrollToPreferenceSection,
        ),
      );
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <div
      className="cookie-policy-page"
      dangerouslySetInnerHTML={{ __html: COOKIE_POLICY_MARKUP }}
    />
  );
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll reveal fallback — spec "Animations / On scroll".
 *
 * Browsers with scroll-driven animations handle `.reveal` in pure CSS
 * (see globals.css). Everywhere else this adds `js-reveal` to <html>, which
 * arms the hidden state, then marks each `.reveal` element visible as it
 * enters the viewport. If this never runs, nothing is hidden.
 */
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline: view()")
    ) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    document.documentElement.classList.add("js-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
      if (!el.classList.contains("is-visible")) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

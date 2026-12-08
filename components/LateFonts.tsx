"use client";

import { useEffect } from "react";

/**
 * Marks <html> with data-late-fonts once the page has fully loaded, which
 * switches `.serif-italic` elements (marquee, founder quote) to the Fraunces
 * italic face. Doing this after load keeps that 80 KB font off the critical
 * path for first paint. See .serif-italic in app/globals.css.
 */
export default function LateFonts() {
  useEffect(() => {
    const flag = () => document.documentElement.setAttribute("data-late-fonts", "");
    if (document.readyState === "complete") {
      flag();
      return;
    }
    window.addEventListener("load", flag, { once: true });
    return () => window.removeEventListener("load", flag);
  }, []);
  return null;
}

"use client";

import { useEffect } from "react";

/**
 * One tiny script for scroll reveals and rolling numbers.
 * Any element with `data-reveal` that starts below the fold is hidden
 * (.is-pending) and fades/slides in when it scrolls into view.
 * Content is fully visible without JavaScript and for reduced motion.
 */
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fold = window.innerHeight * 0.92;
    const pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top > fold,
    );
    if (!pending.length) return;

    pending.forEach((el) => el.classList.add("is-pending"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("is-pending");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}

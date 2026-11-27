"use client";

import { useEffect } from "react";

// Sections arrive visible in the HTML, so the page never waits on this script.
// When it runs, only sections that are still below the screen are tucked away,
// and each one slides in as it is scrolled to.
export function useReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) return;

    const below = Array.from(document.querySelectorAll<HTMLElement>(".reveal")).filter(
      (node) => node.getBoundingClientRect().top > window.innerHeight
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
    );

    below.forEach((node) => {
      node.classList.add("reveal-pending");
      observer.observe(node);
    });

    return () => {
      observer.disconnect();
      below.forEach((node) => node.classList.remove("reveal-pending"));
    };
  }, []);
}

"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const reveals = document.querySelectorAll<HTMLElement>(".reveal");

    const revealOnScroll = () => {
      for (const el of reveals) {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 150) {
          el.classList.add("active");
        }
      }
    };

    window.addEventListener("scroll", revealOnScroll, { passive: true });
    revealOnScroll(); // run once on mount

    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);

  return null;
}

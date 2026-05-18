"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "./index";

/**
 * Subtle parallax on a hero image / element.
 */
export function useParallax<T extends HTMLElement>(strength = 0.2) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: strength * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [strength]);

  return ref;
}

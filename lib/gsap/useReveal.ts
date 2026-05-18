"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "./index";

type RevealOptions = {
  y?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  selector?: string;
};

/**
 * Attach to a container ref; elements matching `selector` reveal on scroll.
 * Default reveals direct children with data-reveal attribute.
 */
export function useReveal<T extends HTMLElement>(opts: RevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const {
    y = 40,
    duration = 1.1,
    delay = 0,
    stagger = 0.12,
    selector = "[data-reveal]",
  } = opts;

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const targets = el.querySelectorAll<HTMLElement>(selector);
    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        opacity: 0,
        y,
        duration,
        delay,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, el);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [y, duration, delay, stagger, selector]);

  return ref;
}

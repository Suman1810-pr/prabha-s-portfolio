"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const EASE = {
  expoOut: "power4.out",
  quintOut: "power3.out",
  editorial: "expo.out",
  smooth: "power2.inOut",
};

export function isReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

/**
 * Unmistakable scroll reveal that NEVER hides elements upfront (opacity stays 1 until enter).
 * When an element enters the viewport, GSAP smoothly animates it from offset to natural state.
 */
export function revealWhenVisible(
  rootEl,
  selector,
  fromVars = { y: 42, opacity: 0.08 },
  stagger = 0.08,
  duration = 0.78,
) {
  if (typeof window === "undefined" || !rootEl || isReducedMotion()) return () => {};
  const nodes = Array.from(rootEl.querySelectorAll(selector));
  if (!nodes.length) return () => {};

  const vh = window.innerHeight || 900;
  const pending = new Set();

  nodes.forEach((node) => {
    const rect = node.getBoundingClientRect();
    if (rect.top > vh * 0.94) {
      pending.add(node);
    }
  });

  if (!pending.size || typeof IntersectionObserver === "undefined") {
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const entering = [];
      entries.forEach((entry) => {
        if (entry.isIntersecting && pending.has(entry.target)) {
          pending.delete(entry.target);
          observer.unobserve(entry.target);
          entering.push(entry.target);
        }
      });
      if (entering.length) {
        gsap.fromTo(entering, fromVars, {
          y: 0,
          x: 0,
          scale: 1,
          opacity: 1,
          duration,
          stagger,
          ease: "power4.out",
          clearProps: "transform,opacity",
        });
      }
    },
    { threshold: 0.05, rootMargin: "0px 0px -16px 0px" },
  );

  pending.forEach((node) => observer.observe(node));
  return () => observer.disconnect();
}

/**
 * Animated horizontal divider line draw (scaleX 0 -> 1) on viewport enter.
 */
export function drawHairline(rootEl, selector) {
  if (typeof window === "undefined" || !rootEl || isReducedMotion()) return () => {};
  const lines = Array.from(rootEl.querySelectorAll(selector));
  if (!lines.length || typeof IntersectionObserver === "undefined") return () => {};

  const pending = new Set(lines);
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && pending.has(entry.target)) {
          pending.delete(entry.target);
          observer.unobserve(entry.target);
          gsap.fromTo(
            entry.target,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.9, ease: "power3.inOut", clearProps: "transform" },
          );
        }
      });
    },
    { threshold: 0.05 },
  );

  lines.forEach((l) => observer.observe(l));
  return () => observer.disconnect();
}

/**
 * Dramatic clip-path curtain/mask wipe on viewport enter (never stays permanently clipped).
 */
export function wipeClipPath(rootEl, selector) {
  if (typeof window === "undefined" || !rootEl || isReducedMotion()) return () => {};
  const targets = Array.from(rootEl.querySelectorAll(selector));
  if (!targets.length || typeof IntersectionObserver === "undefined") return () => {};

  const vh = window.innerHeight || 900;
  const pending = new Set();
  targets.forEach((t) => {
    if (t.getBoundingClientRect().top > vh * 0.94) pending.add(t);
  });
  if (!pending.size) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && pending.has(entry.target)) {
          pending.delete(entry.target);
          observer.unobserve(entry.target);
          gsap.fromTo(
            entry.target,
            { clipPath: "inset(22% 0% 22% 0%)", scale: 1.05 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              duration: 1.0,
              ease: "power4.out",
              clearProps: "clipPath,transform",
            },
          );
        }
      });
    },
    { threshold: 0.08 },
  );

  pending.forEach((t) => observer.observe(t));
  return () => observer.disconnect();
}

export { gsap, ScrollTrigger, useGSAP };

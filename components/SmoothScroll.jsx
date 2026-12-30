"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, isReducedMotion } from "@/lib/gsap";
import { syncScrollLock } from "@/lib/scroll-lock";

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const reduced = isReducedMotion();
    if (reduced) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.4,
      infinite: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    if (typeof window !== "undefined") {
      window.lenis = lenis;
    }
    // Child components may have requested a scroll lock before Lenis existed.
    syncScrollLock();

    const handleAnchorClick = (e) => {
      if (e.defaultPrevented) return;
      const target = e.target instanceof Element ? e.target.closest("a") : null;
      if (!target) return;
      const href = target.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const mappedHref = href === "#portfolio" ? "#work" : href;
        const el = document.querySelector(mappedHref);
        if (el) {
          e.preventDefault();
          // Lenis may be stopped by a modal or menu; scrollTo is ignored while stopped.
          lenis.start?.();
          lenis.scrollTo(el, { offset: 0, duration: 1.1 });
        }
      }
    };

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    let cancelled = false;
    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("resize", handleResize);

    // Refresh ScrollTrigger once fonts settle to ensure accurate positions
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("resize", handleResize);
      lenis.destroy();
      if (typeof window !== "undefined") {
        delete window.lenis;
      }
    };
  }, []);

  return <>{children}</>;
}

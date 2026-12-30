"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Lightweight desktop-only custom follower ring + contextual label.
 * Never intercepts pointer events or text selection, and unmounts on touch/reduced-motion.
 */
export default function CustomCursor() {
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState("default"); // default | interactive | pill | text
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!finePointer || reducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    // Keep the ring/dot centred on the pointer even as their size changes by mode.
    gsap.set([ring, dot], { xPercent: -50, yPercent: -50 });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

    let isVisible = false;

    const handleMove = (e) => {
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const cursorTag = target.closest("[data-cursor]");
      if (cursorTag) {
        const tagValue = cursorTag.getAttribute("data-cursor") || "";
        setLabel(tagValue);
        setMode("pill");
        return;
      }

      if (target.closest("input, textarea, select")) {
        setLabel("");
        setMode("text");
        return;
      }

      if (target.closest("a, button, [role='button']")) {
        setLabel("");
        setMode("interactive");
        return;
      }

      setLabel("");
      setMode("default");
    };

    const handleLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    const handleDown = () => {
      gsap.to(ring, { scale: 0.82, duration: 0.14, ease: "power2.out" });
    };

    const handleUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.22, ease: "power2.out" });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [finePointer, reducedMotion]);

  if (!finePointer || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9990] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out will-change-transform ${
          mode === "pill"
            ? "h-16 w-16 border-[#AD49E1]/80 bg-[#3E065F]/75 backdrop-blur-md shadow-[0_0_25px_rgba(173,73,225,0.45)]"
            : mode === "interactive"
              ? "h-11 w-11 border-[#AD49E1]/75 bg-[#8E05C2]/15 shadow-[0_0_18px_rgba(142,5,194,0.3)]"
              : mode === "text"
                ? "h-4 w-4 border-[#AD49E1]/40 opacity-35"
                : "h-8 w-8 border-[#AD49E1]/45 bg-transparent"
        }`}
      >
        {label && (
          <span
            className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#EBD3F8] font-semibold select-none"
            style={{ fontFamily: '"Fragment Mono", monospace' }}
          >
            {label}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full bg-[#EBD3F8] shadow-[0_0_10px_rgba(173,73,225,0.8)] transition-[width,height,opacity] duration-150 will-change-transform ${
          mode === "pill" || mode === "text" ? "h-0 w-0 opacity-0" : mode === "interactive" ? "h-1.5 w-1.5 opacity-90" : "h-1.5 w-1.5 opacity-80"
        }`}
      />
    </div>
  );
}

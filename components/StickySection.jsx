"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Sticky card-stacking wrapper that pins sections at top: 0 when <= viewport height,
 * or pins at `calc(100vh - height)` for taller sections so all content remains reachable
 * before the next section glides up over it.
 */
export default function StickySection({ children, zIndex = 20, className = "", id }) {
  const ref = useRef(null);
  const lastTopRef = useRef(0);
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const updateTop = () => {
      const vh = window.innerHeight || 900;
      const h = el.offsetHeight || 0;
      const next = h > vh ? Math.round(vh - h) : 0;
      // Avoid ResizeObserver feedback loops by only committing real changes.
      if (next === lastTopRef.current) return;
      lastTopRef.current = next;
      setStickyTop(next);
    };

    updateTop();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateTop) : null;
    ro?.observe(el);
    window.addEventListener("resize", updateTop, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", updateTop);
    };
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      style={{
        position: "sticky",
        top: `${stickyTop}px`,
        zIndex,
      }}
      className={`w-full ${className}`}
    >
      {children}
    </div>
  );
}

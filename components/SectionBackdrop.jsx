"use client";

import React from "react";

const VARIANT_SCRIM = {
  dark: "bg-gradient-to-b from-[#09080D]/80 via-[#09080D]/55 to-[#09080D]/85",
  light: "bg-gradient-to-b from-[#F6F3FA]/70 via-[#F6F3FA]/45 to-[#F6F3FA]/75",
};

/**
 * Full-bleed decorative section background image with contrast-preserving scrim.
 * Keeps foreground editorial typography legible on both dark and light sections.
 */
export default function SectionBackdrop({
  src,
  variant = "dark",
  imageClassName = "opacity-50 object-center",
  scrimClassName = "",
  priority = false,
}) {
  if (!src) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
      <img
        src={src}
        alt=""
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchpriority={priority ? "high" : undefined}
        className={`h-full w-full object-cover ${imageClassName}`}
      />
      <div className={`absolute inset-0 ${scrimClassName || VARIANT_SCRIM[variant] || VARIANT_SCRIM.dark}`} />
    </div>
  );
}

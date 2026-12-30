"use client";

import React from "react";

/**
 * Splits text into masked word spans for GSAP ScrollTrigger reveals
 * without DOM mutation or SSR hydration mismatch.
 */
export function RevealWords({ text, className = "", wordClassName = "reveal-word" }) {
  const words = String(text || "").split(" ");
  return (
    <>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <span className={`inline-block will-change-transform ${wordClassName} ${className}`}>{word}</span>
          </span>
          {idx < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </>
  );
}

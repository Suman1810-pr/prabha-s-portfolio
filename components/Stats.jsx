"use client";

import React, { useRef, useState, useEffect } from "react";
import { about } from "@/data/content";
import { RevealWords } from "./RevealText";
import { drawHairline, revealWhenVisible, isReducedMotion } from "@/lib/gsap";

function AnimatedNumber({ value, suffix = "", decimals = 0, start = false }) {
  const initial = decimals > 0 ? Number(value).toFixed(decimals) : Number(value);
  const [displayValue, setDisplayValue] = useState(initial);

  useEffect(() => {
    if (!start || isReducedMotion()) {
      setDisplayValue(initial);
      return;
    }

    let startTimestamp = null;
    const duration = 1100;
    const target = Number(value);
    let rafId = 0;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = easedProgress * target;
      setDisplayValue(decimals > 0 ? current.toFixed(decimals) : Math.floor(current));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(initial);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [start, value, decimals, initial]);

  return (
    <span>
      {displayValue}
      {suffix && <span className="text-[#873EF9] font-normal ml-0.5">{suffix}</span>}
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const cleanups = [
      drawHairline(el, ".stats-rule"),
      revealWhenVisible(el, ".stats-word", { y: 30, opacity: 0.12 }, 0.05),
      revealWhenVisible(el, ".stats-metric", { y: 36, opacity: 0.1 }, 0.1),
    ];

    if (typeof IntersectionObserver === "undefined") {
      setStarted(true);
      return () => cleanups.forEach((fn) => fn());
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="relative z-20 w-full bg-[#EEE7F8] text-[#09080D] py-16 sm:py-24 border-t border-[#873EF9]/15 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#873EF9] font-semibold font-mono block mb-3">
              02 / VERIFIED IMPACT
            </span>
            <h2
              className="text-left tracking-tight leading-[1.1] max-w-2xl"
              style={{
                fontFamily: '"Fraunces", serif',
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: "clamp(28px, 4vw, 48px)",
                color: "#09080D",
                letterSpacing: "-0.02em",
              }}
            >
              <RevealWords text="Measurable Engineering" wordClassName="stats-word" />{" "}
              <span style={{ color: "#873EF9" }}>
                <RevealWords text="Production Impact." wordClassName="stats-word" />
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-[#2E2144] font-mono">
            Track record across live commercial web launches, enterprise Odoo ERP modules, and academic excellence.
          </p>
        </div>

        <div className="stats-rule h-[1px] w-full bg-[#873EF9]/25" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 lg:divide-x divide-[#873EF9]/20 py-10">
          {about.stats.map((stat, idx) => (
            <div key={idx} className="stats-metric group flex flex-col justify-between lg:px-8 first:lg:pl-0 last:lg:pr-0">
              <span className="text-[11px] font-mono text-[#4A3B66] tracking-widest uppercase mb-4">
                {String(idx + 1).padStart(2, "0")} / METRIC
              </span>

              <div
                className="tracking-tight text-[#09080D] group-hover:text-[#873EF9] transition-colors duration-200"
                style={{
                  fontFamily: '"Fraunces", serif',
                  fontStyle: "italic",
                  fontWeight: 500,
                  fontSize: "clamp(54px, 6.5vw, 88px)",
                  lineHeight: 0.95,
                }}
              >
                <AnimatedNumber value={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} start={started} />
              </div>

              <p className="text-xs sm:text-sm text-[#2E2144] mt-4 font-mono tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="stats-rule h-[1px] w-full bg-[#873EF9]/25" />
      </div>
    </section>
  );
}

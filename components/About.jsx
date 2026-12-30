"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin, GraduationCap } from "lucide-react";
import { RevealWords } from "./RevealText";
import SectionBackdrop from "./SectionBackdrop";
import { about } from "@/data/content";
import { drawHairline, revealWhenVisible, wipeClipPath, isReducedMotion } from "@/lib/gsap";

function AnimatedNumber({ value, suffix = "", decimals = 0, start = false }) {
  const initial = decimals > 0 ? Number(value).toFixed(decimals) : Number(value);
  const [displayValue, setDisplayValue] = useState(initial);

  useEffect(() => {
    if (!start || isReducedMotion()) {
      setDisplayValue(initial);
      return;
    }
    let startTimestamp = null;
    const duration = 950;
    const target = Number(value);
    let rafId = 0;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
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

export default function About() {
  const sectionRef = useRef(null);
  const [statsStarted, setStatsStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const cleanups = [
      drawHairline(el, ".about-rule"),
      wipeClipPath(el, ".about-monogram-plate"),
      revealWhenVisible(el, ".about-word", { y: 28, opacity: 0.12 }, 0.045),
      revealWhenVisible(el, ".about-para", { y: 24, opacity: 0.15 }, 0.09),
      revealWhenVisible(el, ".about-stat", { y: 22, opacity: 0.15 }, 0.07),
    ];

    const statsBand = el.querySelector(".about-stats-band");
    let obs;
    if (statsBand && typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setStatsStarted(true);
            obs.disconnect();
          }
        },
        { threshold: 0.15 },
      );
      obs.observe(statsBand);
    } else {
      setStatsStarted(true);
    }

    return () => {
      cleanups.forEach((fn) => fn());
      obs?.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 w-full bg-[#F6F3FA] text-[#09080D] py-14 sm:py-20 rounded-t-[32px] sm:rounded-t-[44px] border-t border-[#873EF9]/20 shadow-[0_-25px_60px_rgba(9,8,13,0.3)] overflow-hidden"
    >
      <SectionBackdrop
        src="/images/backgrounds/about-bg.jpg"
        variant="light"
        imageClassName="opacity-60 object-center"
        scrimClassName="bg-gradient-to-b from-[#F6F3FA]/65 via-[#F6F3FA]/40 to-[#F6F3FA]/80"
      />
      <div className="absolute top-0 right-1/4 w-[480px] h-[280px] bg-[#A855F7]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4 pb-4 mb-6">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#873EF9] animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#160B2D] font-semibold font-mono">01 / ABOUT ME</span>
          </div>
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#4A3B66] hidden sm:inline">
            Full Stack Developer &amp; IT Team Leader
          </span>
        </div>
        <div className="about-rule h-[1px] w-full bg-[#873EF9]/20 mb-8 sm:mb-10" />

        {/* Split Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-12">
          <div className="lg:col-span-5">
            <h2
              className="text-left tracking-tight leading-[1.06] mb-6"
              style={{
                fontFamily: '"Fraunces", serif',
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: "clamp(34px, 4.4vw, 54px)",
                color: "#09080D",
                letterSpacing: "-0.025em",
              }}
            >
              <RevealWords text="More Than" wordClassName="about-word" />{" "}
              <span className="text-[#873EF9]">
                <RevealWords text="Writing Code." wordClassName="about-word" />
              </span>
            </h2>

            <div className="about-monogram-plate relative w-full py-6 px-7 bg-gradient-to-br from-[#160B2D] via-[#120826] to-[#09080D] text-white overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(168,85,247,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.28) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="relative z-10 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#A855F7] block mb-1">PRABHA PARMAR</span>
                  <div
                    className="text-5xl sm:text-6xl leading-none text-white/95 select-none"
                    style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}
                  >
                    PP<span className="text-[#A855F7]">.</span>
                  </div>
                </div>
                <div className="text-right font-mono text-[11px] text-zinc-300 space-y-0.5">
                  <div className="text-[#EEE7F8] font-semibold">MCA · 9.15 CGPA (GTU)</div>
                  <div className="text-[#A855F7]">Ahmedabad, India</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p
              className="about-para text-[#09080D] font-medium"
              style={{
                fontFamily: '"Fraunces", serif',
                fontStyle: "italic",
                fontSize: "clamp(19px, 2.1vw, 24px)",
                lineHeight: 1.45,
              }}
            >
              I am a Full Stack Developer passionate about building reliable, scalable, and user-friendly digital experiences across backend
              architecture, API design, databases, and modern frontends.
            </p>

            <p className="about-para text-[#2E2144] text-xs sm:text-[13.5px] leading-relaxed font-mono">
              Contributed to 40+ live commercial websites and 10+ custom Odoo ERP/CRM modules, guiding engineering teams from requirement
              discovery and legacy migration (PHP to Python/Django) to production cloud deployment.
            </p>

            <div className="pt-4 border-t border-[#873EF9]/15 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#160B2D]">
              <span className="inline-flex items-center gap-2 font-semibold">
                <GraduationCap className="w-4 h-4 text-[#873EF9]" />
                MCA (9.15 CGPA) · Appreciated Odoo Developer
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#873EF9] font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                Open to Full-Stack &amp; Leadership Roles
              </span>
            </div>
          </div>
        </div>

        {/* Integrated Compact Verified Impact Strip */}
        <div className="about-rule h-[1px] w-full bg-[#873EF9]/20" />
        <div className="about-stats-band grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-[#873EF9]/20 py-7">
          {about.stats.map((stat, idx) => (
            <div key={idx} className="about-stat group lg:px-7 first:lg:pl-0 last:lg:pr-0">
              <div
                className="tracking-tight text-[#09080D] group-hover:text-[#873EF9] transition-colors"
                style={{
                  fontFamily: '"Fraunces", serif',
                  fontStyle: "italic",
                  fontWeight: 500,
                  fontSize: "clamp(38px, 4.6vw, 56px)",
                  lineHeight: 1,
                }}
              >
                <AnimatedNumber value={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} start={statsStarted} />
              </div>
              <p className="text-[11px] sm:text-xs text-[#2E2144] mt-2 font-mono">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="about-rule h-[1px] w-full bg-[#873EF9]/20" />
      </div>
    </section>
  );
}

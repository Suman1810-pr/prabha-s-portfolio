"use client";

import React, { useEffect, useRef } from "react";
import { experience } from "@/data/content";
import { RevealWords } from "./RevealText";
import SectionBackdrop from "./SectionBackdrop";
import { gsap, drawHairline, revealWhenVisible, useGSAP, isReducedMotion } from "@/lib/gsap";

const ROLE_TECH = [
  ["Python", "Django", "React.js", "Next.js", "PostgreSQL", "REST APIs"],
  ["Python", "Django", "Technical Writing", "API Workflows"],
  ["Python", "Odoo ORM", "PostgreSQL", "XML Views"],
  ["Facilitation", "Program Coordination"],
];

export default function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotion()) return;
    const cleanups = [
      drawHairline(el, ".exp-rule"),
      revealWhenVisible(el, ".exp-word", { y: 26, opacity: 0.14 }, 0.045),
      revealWhenVisible(el, ".exp-entry-content", { y: 26, opacity: 0.14 }, 0.08),
      revealWhenVisible(el, ".exp-marker", { scale: 0.6, opacity: 0.25 }, 0.07),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, []);

  useGSAP(
    () => {
      if (isReducedMotion()) return;
      const timelineEl = timelineRef.current;
      if (!timelineEl) return;

      gsap.fromTo(
        ".exp-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineEl,
            start: "top 78%",
            end: "bottom 75%",
            scrub: 0.45,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative z-20 w-full bg-[#FFFFFF] text-[#09080D] py-14 sm:py-20 rounded-t-[32px] sm:rounded-t-[44px] border-t border-[#873EF9]/20 shadow-[0_-25px_55px_rgba(9,8,13,0.3)] overflow-hidden"
    >
      <SectionBackdrop
        src="/images/backgrounds/experience-bg.jpg"
        variant="light"
        imageClassName="opacity-70 object-center"
        scrimClassName="bg-gradient-to-r from-white/80 via-white/50 to-white/35"
      />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#873EF9] animate-pulse" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#160B2D] font-semibold font-mono">
                03 / EXPERIENCE
              </span>
            </div>

            <h2
              className="text-left tracking-tight leading-[1.08]"
              style={{
                fontFamily: '"Fraunces", serif',
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: "clamp(28px, 3.8vw, 46px)",
                color: "#09080D",
                letterSpacing: "-0.02em",
              }}
            >
              <RevealWords text="Professional" wordClassName="exp-word" />{" "}
              <span style={{ color: "#873EF9" }}>
                <RevealWords text="Timeline." wordClassName="exp-word" />
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs text-[#2E2144] font-mono">{experience.intro}</p>
        </div>

        <div ref={timelineRef} className="relative pl-9 sm:pl-14">
          <div aria-hidden="true" className="absolute left-[13px] sm:left-[21px] top-2 bottom-2 w-[2px] bg-[#873EF9]/15 rounded-full" />
          <div
            aria-hidden="true"
            className="exp-line-fill absolute left-[13px] sm:left-[21px] top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#873EF9] via-[#A855F7] to-[#160B2D] will-change-transform"
          />

          <div className="space-y-8">
            {experience.items.map((item, idx) => {
              const techs = ROLE_TECH[idx] || [];
              // Keep top 2 concise responsibilities per role for crisp scanability
              const summaryPoints = item.points.slice(0, 2);
              return (
                <div key={`${item.company}-${idx}`} className="relative">
                  <div className="exp-marker absolute -left-9 sm:-left-14 top-0.5 flex h-7 w-7 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 border-[#873EF9] bg-white text-[10px] font-mono font-bold text-[#873EF9] shadow-sm">
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  <div className="exp-entry-content group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 pb-8">
                    <div className="lg:col-span-5">
                      <span className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#873EF9] font-semibold block mb-1">
                        {item.period}
                      </span>
                      <h3
                        className="text-xl sm:text-2xl font-medium text-[#09080D] group-hover:text-[#873EF9] transition-colors leading-tight mb-1"
                        style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}
                      >
                        {item.role}
                      </h3>
                      <div className="text-xs font-mono text-[#2E2144] font-semibold">{item.company}</div>
                    </div>

                    <div className="lg:col-span-7">
                      <ul className="space-y-2 mb-3">
                        {summaryPoints.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#2E2144] leading-relaxed font-mono">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#873EF9] shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      {techs.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-[#4A3B66]">
                          <span className="uppercase tracking-wider text-[#873EF9] font-semibold">Stack:</span>
                          {techs.map((t, tIdx) => (
                            <React.Fragment key={t}>
                              <span>{t}</span>
                              {tIdx < techs.length - 1 && <span className="text-[#873EF9]/40">·</span>}
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {idx < experience.items.length - 1 && <div className="exp-rule h-[1px] w-full bg-[#873EF9]/15" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

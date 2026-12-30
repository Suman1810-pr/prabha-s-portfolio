"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUp, Linkedin, Mail, Phone } from "lucide-react";
import { site, socials } from "@/data/content";
import Magnetic from "./Magnetic";
import { revealWhenVisible, isReducedMotion } from "@/lib/gsap";

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || isReducedMotion()) return;
    const cleanups = [
      revealWhenVisible(el, ".footer-wordmark", { y: 24, opacity: 0.3 }, 0.05),
      revealWhenVisible(el, ".footer-bar", { y: 12, opacity: 0.3 }, 0.05),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const scrollToTop = () => {
    if (typeof window !== "undefined" && window.lenis) {
      window.lenis.start?.();
      window.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-30 w-full bg-[#FFFFFF] text-[#09080D] pt-6 sm:pt-10 pb-3 sm:pb-4 rounded-t-[32px] sm:rounded-t-[44px] border-t border-[#873EF9]/20 shadow-[0_-20px_50px_rgba(9,8,13,0.3)] overflow-hidden select-none"
    >
      <div className="relative z-10 w-full px-0 mx-0 overflow-visible select-none">
        <div className="footer-wordmark w-full flex items-center justify-center p-0 m-0">
          <svg
            viewBox="0 0 1000 240"
            className="w-full h-[130px] sm:h-[190px] md:h-[260px] lg:h-[320px] xl:h-[360px] select-none block overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="wowElectricPurpleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8E05C2" stopOpacity="1" />
                <stop offset="28%" stopColor="#700B97" stopOpacity="0.95" />
                <stop offset="62%" stopColor="#3E065F" stopOpacity="0.6" />
                <stop offset="88%" stopColor="#3E065F" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="wowStrokeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8E05C2" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#700B97" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#3E065F" stopOpacity="0" />
              </linearGradient>
            </defs>

            <text
              x="0"
              y="205"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#wowElectricPurpleGrad)"
              stroke="url(#wowStrokeGrad)"
              strokeWidth="0.8"
              style={{
                fontFamily: '"Big Shoulders Display", "Bebas Neue", "Impact", "Anton", sans-serif',
                fontWeight: 900,
                letterSpacing: "-0.02em",
                fontSize: "210px",
              }}
            >
              PRABHA&apos;SWEB
            </text>
          </svg>
        </div>
      </div>

      <div className="footer-bar relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-2 pb-1 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#2E2144] font-mono">
        <span className="text-[#4A3B66] text-center sm:text-left text-[11px] sm:text-xs">
          © {new Date().getFullYear()}. PRABHA&apos;SWEB — All rights reserved.
        </span>

        <div className="flex items-center gap-2.5">
          {socials.linkedin && (
            <Magnetic strength={0.25}>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-[#873EF9]/20 bg-[#F6F3FA] text-[#160B2D] hover:text-white hover:border-[#873EF9] hover:bg-[#873EF9] flex items-center justify-center transition-all"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </Magnetic>
          )}
          <Magnetic strength={0.25}>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="w-8 h-8 rounded-full border border-[#873EF9]/20 bg-[#F6F3FA] text-[#160B2D] hover:text-white hover:border-[#873EF9] hover:bg-[#873EF9] flex items-center justify-center transition-all"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a
              href={`tel:${site.phone.replace(/\s+/g, "")}`}
              aria-label="Phone"
              className="w-8 h-8 rounded-full border border-[#873EF9]/20 bg-[#F6F3FA] text-[#160B2D] hover:text-white hover:border-[#873EF9] hover:bg-[#873EF9] flex items-center justify-center transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
          </Magnetic>

          <Magnetic strength={0.28}>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="group w-9 h-9 rounded-full bg-gradient-to-r from-[#873EF9] to-[#A855F7] text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-[0_6px_18px_rgba(135,62,249,0.35)]"
            >
              <ArrowUp className="w-3.5 h-3.5 stroke-[2.5] group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}

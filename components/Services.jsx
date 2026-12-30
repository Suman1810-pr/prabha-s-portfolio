"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Workflow,
  GraduationCap,
  Megaphone,
  Server,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import { services } from "@/data/content";
import { RevealWords } from "./RevealText";
import Magnetic from "./Magnetic";
import ParticleDissolveButton from "./ParticleDissolveButton";
import SectionBackdrop from "./SectionBackdrop";
import { drawHairline, revealWhenVisible, isReducedMotion } from "@/lib/gsap";

const ICON_MAP = {
  globe: Globe,
  smartphone: Smartphone,
  workflow: Workflow,
  graduation: GraduationCap,
  megaphone: Megaphone,
  server: Server,
};

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
  }),
};

export default function Services() {
  const sectionRef = useRef(null);
  const [[activeIdx, direction], setSlide] = useState([0, 1]);

  const cards = services.cards;
  const total = cards.length;
  const current = cards[activeIdx];
  const Icon = ICON_MAP[current.icon] || Globe;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotion()) return;
    const cleanups = [
      drawHairline(el, ".srv-rule"),
      revealWhenVisible(el, ".srv-word", { y: 24, opacity: 0.14 }, 0.045),
      revealWhenVisible(el, ".services-stage", { y: 20, opacity: 0.15 }, 0.06),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const goTo = (nextIdx) => {
    if (nextIdx === activeIdx) return;
    const dir = nextIdx > activeIdx ? 1 : -1;
    setSlide([nextIdx, dir]);
  };

  const handlePrev = () => {
    const next = activeIdx === 0 ? total - 1 : activeIdx - 1;
    setSlide([next, -1]);
  };

  const handleNext = () => {
    const next = activeIdx === total - 1 ? 0 : activeIdx + 1;
    setSlide([next, 1]);
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const handleSelectService = (item) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("prabha:select-service", {
          detail: { service: item.shortTitle, title: item.title },
        }),
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative z-20 w-full bg-[#F6F3FA] text-[#09080D] py-14 sm:py-20 rounded-t-[32px] sm:rounded-t-[44px] border-t border-[#873EF9]/20 shadow-[0_-25px_55px_rgba(9,8,13,0.3)] overflow-hidden"
    >
      <SectionBackdrop
        src="/images/backgrounds/services-bg.jpg"
        variant="light"
        imageClassName="opacity-70 object-center"
        scrimClassName="bg-gradient-to-b from-[#F6F3FA]/55 via-[#F6F3FA]/30 to-[#F6F3FA]/65"
      />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#873EF9] animate-pulse" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#160B2D] font-semibold font-mono">05 / SERVICES</span>
            </div>

            <h2
              className="text-left tracking-tight leading-[1.1]"
              style={{
                fontFamily: '"Fraunces", serif',
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: "clamp(28px, 3.8vw, 46px)",
                color: "#09080D",
                letterSpacing: "-0.02em",
              }}
            >
              <RevealWords text="Services That" wordClassName="srv-word" />{" "}
              <span style={{ color: "#873EF9" }}>
                <RevealWords text="Grow Your Business." wordClassName="srv-word" />
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end">
            <span className="text-xs font-mono text-[#4A3B66] tracking-widest">
              <span className="text-[#873EF9] font-bold">{String(activeIdx + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
            </span>

            <Magnetic strength={0.18}>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Service"
                className="w-9 h-9 rounded-full border border-[#873EF9]/30 text-[#160B2D] hover:bg-[#873EF9] hover:text-white hover:border-[#873EF9] flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </Magnetic>

            <Magnetic strength={0.18}>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Service"
                className="w-9 h-9 rounded-full border border-[#873EF9]/30 text-[#160B2D] hover:bg-[#873EF9] hover:text-white hover:border-[#873EF9] flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Minimal Service Tabs */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-4">
          {cards.map((item, idx) => {
            const isSelected = activeIdx === idx;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => goTo(idx)}
                className={`relative pb-1.5 text-xs font-mono transition-colors cursor-pointer ${
                  isSelected ? "text-[#873EF9] font-semibold" : "text-[#4A3B66] hover:text-[#09080D]"
                }`}
              >
                <span className="mr-1.5 opacity-60">{item.num}</span>
                <span>{item.shortTitle}</span>
                {isSelected && (
                  <motion.span
                    layoutId="service-tab-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#873EF9] to-[#A855F7]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="srv-rule h-[1px] w-full bg-[#873EF9]/20" />

        {/* Cardless Editorial Slider Stage */}
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") handlePrev();
            if (e.key === "ArrowRight") handleNext();
          }}
          aria-label="Services Slider"
          className="services-stage relative overflow-hidden py-10 sm:py-14 focus:outline-none"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.num}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={handleDragEnd}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center cursor-grab active:cursor-grabbing"
            >
              {/* Left: Editorial Title + 1-Line Pitch */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-5 h-5 text-[#873EF9]" />
                  <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#873EF9] font-semibold">
                    Service {current.num}
                  </span>
                </div>

                <h3
                  className="text-3xl sm:text-5xl font-medium text-[#09080D] leading-[1.08] mb-4"
                  style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}
                >
                  {current.title}
                </h3>

                <p className="text-sm sm:text-base text-[#2E2144] font-mono leading-relaxed max-w-xl">
                  {current.summary}
                </p>
              </div>

              {/* Right: Compact Scope + CTA */}
              <div className="lg:col-span-5 lg:border-l lg:border-[#873EF9]/20 lg:pl-10 flex flex-col items-start justify-between gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 w-full">
                  {current.highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-xs sm:text-[13px] font-mono text-[#160B2D]">
                      <Check className="w-3.5 h-3.5 text-[#873EF9] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Magnetic strength={0.18}>
                  <ParticleDissolveButton
                    href="#contact"
                    onClick={() => handleSelectService(current)}
                    ariaLabel={`Get a quote for ${current.title}`}
                    animateOnMount={false}
                    buttonClassName="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#873EF9] to-[#A855F7] text-white text-xs font-semibold uppercase tracking-wider font-mono shadow-[0_8px_24px_rgba(135,62,249,0.35)] hover:scale-[1.03] transition-transform cursor-pointer"
                  >
                    <span>Get Quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </ParticleDissolveButton>
                </Magnetic>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="srv-rule h-[1px] w-full bg-[#873EF9]/20" />

        {/* Bottom Minimal Bar: Pagination Dots + 1-Line Delivery Flow */}
        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {cards.map((item, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`View ${item.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isSelected ? "w-8 bg-gradient-to-r from-[#873EF9] to-[#A855F7]" : "w-2 bg-[#873EF9]/25 hover:bg-[#873EF9]/50"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-[#4A3B66]">
            {services.process.steps.map((step, idx) => (
              <React.Fragment key={step.num}>
                <span>
                  <span className="text-[#873EF9] font-semibold mr-1">{step.num}</span>
                  {step.title}
                </span>
                {idx < services.process.steps.length - 1 && <span className="text-[#873EF9]/40">/</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

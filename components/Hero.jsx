"use client";

import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles, MapPin } from "lucide-react";
import Magnetic from "./Magnetic";
import ParticleDissolveButton from "./ParticleDissolveButton";
import SectionBackdrop from "./SectionBackdrop";
import { gsap, useGSAP, isReducedMotion } from "@/lib/gsap";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";

export default function Hero() {
  const containerRef = useRef(null);
  const orbRef = useRef(null);
  const sculptureRef = useRef(null);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const portfolioX = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);

  useGSAP(
    () => {
      if (isReducedMotion()) return;
      const el = containerRef.current;
      if (!el) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        ".hero-bg-heading",
        { scale: 1.14, opacity: 0.2 },
        { scale: 1, opacity: 0.9, duration: 1.1, clearProps: "transform,opacity" },
      )
        .fromTo(
          ".hero-eyebrow-pill",
          { y: 20, opacity: 0.25 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "transform,opacity" },
          "-=0.8",
        )
        .fromTo(
          ".hero-title-word",
          { yPercent: 105, opacity: 0.15 },
          { yPercent: 0, opacity: 1, stagger: 0.055, duration: 0.85, clearProps: "transform,opacity" },
          "-=0.55",
        )
        .fromTo(
          ".hero-fade-item",
          { y: 24, opacity: 0.2 },
          { y: 0, opacity: 1, stagger: 0.09, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" },
          "-=0.5",
        )
        .fromTo(
          ".hero-sculpture-item",
          { x: 32, opacity: 0.2 },
          { x: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity" },
          "-=0.65",
        );

      gsap.to(".hero-ring-slow", {
        rotation: 360,
        duration: 36,
        repeat: -1,
        ease: "none",
      });
    },
    { scope: containerRef },
  );

  useEffect(() => {
    if (!finePointer || reducedMotion) return;
    const el = containerRef.current;
    const orb = orbRef.current;
    const sculpture = sculptureRef.current;
    if (!el || !orb) return;

    const orbX = gsap.quickTo(orb, "x", { duration: 0.9, ease: "power3.out" });
    const orbY = gsap.quickTo(orb, "y", { duration: 0.9, ease: "power3.out" });
    const scX = sculpture ? gsap.quickTo(sculpture, "x", { duration: 0.7, ease: "power3.out" }) : null;
    const scY = sculpture ? gsap.quickTo(sculpture, "y", { duration: 0.7, ease: "power3.out" }) : null;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      orbX(nx * 100);
      orbY(ny * 75);
      scX?.(nx * -22);
      scY?.(ny * -18);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    return () => el.removeEventListener("pointermove", onMove);
  }, [finePointer, reducedMotion]);

  const headingLine1 = "Building Digital Experiences".split(" ");
  const headingLine2 = "That Make an Impact.".split(" ");

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen w-full bg-[#09080D] text-white flex flex-col justify-between overflow-hidden pt-24 pb-8"
      style={{
        background: "radial-gradient(ellipse 85% 70% at 65% 25%, #160B2D 0%, #09080D 68%)",
      }}
    >
      <SectionBackdrop
        src="/images/backgrounds/hero-bg.jpg"
        variant="dark"
        priority
        imageClassName="opacity-65 object-center"
        scrimClassName="bg-[linear-gradient(90deg,rgba(9,8,13,0.90)_0%,rgba(9,8,13,0.58)_52%,rgba(22,11,45,0.34)_100%)] after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-t after:from-[#09080D] after:via-transparent after:to-[#09080D]/40"
      />
      <div
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -ml-[390px] -mt-[270px] w-[780px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(135,62,249,0.28)_0%,rgba(168,85,247,0.12)_45%,transparent_72%)] blur-[110px]"
      />

      {/* Subtle ambient background dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: `
            radial-gradient(circle at 14% 28%, #A855F7 1.2px, transparent 1.2px),
            radial-gradient(circle at 38% 72%, #873EF9 1px, transparent 1px),
            radial-gradient(circle at 74% 18%, #EEE7F8 1px, transparent 1px),
            radial-gradient(circle at 86% 64%, #A855F7 1.4px, transparent 1.4px)
          `,
          backgroundSize: "220px 220px",
        }}
      />

      <div className="hero-bg-heading-wrapper">
        <motion.div style={{ x: portfolioX }} className="hero-bg-heading">
          PORTFOLIO
        </motion.div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-6">
        {/* Left Editorial Typography Column */}
        <div className="lg:col-span-8 flex flex-col items-start text-left">
          <div className="hero-eyebrow-pill inline-flex items-center gap-2.5 mb-6">
            <span className="h-2 w-2 rounded-full bg-[#A855F7] animate-pulse" />
            <span
              className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#EEE7F8] font-mono"
              style={{ fontFamily: '"Fragment Mono", monospace' }}
            >
              HELLO, I&apos;M PRABHA PARMAR
            </span>
          </div>

          <h1
            className="tracking-tight leading-[1.02] mb-6"
            style={{
              fontFamily: '"Fraunces", serif',
              fontWeight: 500,
              fontStyle: "italic",
              fontSize: "clamp(42px, 6.4vw, 88px)",
              letterSpacing: "-0.025em",
            }}
          >
            <span className="block text-white">
              {headingLine1.map((word, idx) => (
                <React.Fragment key={`l1-${idx}`}>
                  <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                    <span className="hero-title-word inline-block will-change-transform">{word}</span>
                  </span>
                  {idx < headingLine1.length - 1 ? " " : ""}
                </React.Fragment>
              ))}
            </span>
            <span className="block text-[#A855F7] drop-shadow-[0_0_32px_rgba(135,62,249,0.5)]">
              {headingLine2.map((word, idx) => (
                <React.Fragment key={`l2-${idx}`}>
                  <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                    <span className="hero-title-word inline-block will-change-transform">{word}</span>
                  </span>
                  {idx < headingLine2.length - 1 ? " " : ""}
                </React.Fragment>
              ))}
            </span>
          </h1>

          <p
            className="hero-fade-item mb-6 max-w-xl text-zinc-300 text-sm sm:text-base leading-relaxed"
            style={{ fontFamily: '"Fragment Mono", monospace' }}
          >
            I&apos;m a <span className="text-white font-semibold">Full Stack Developer &amp; IT Team Leader</span> helping businesses
            build scalable <span className="text-white">Web &amp; Mobile Apps</span>, <span className="text-white">CRM/LMS platforms</span>,
            and <span className="text-white">Social Media Marketing</span> growth engines.
          </p>

          <div
            className="hero-fade-item mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-white/15 py-3 text-xs sm:text-[13px] font-mono text-[#EEE7F8]"
            style={{ fontFamily: '"Fragment Mono", monospace' }}
          >
            <span className="text-[#A855F7] font-semibold">Web &amp; Apps</span>
            <span className="text-zinc-600">/</span>
            <span className="text-[#A855F7] font-semibold">CRM &amp; Odoo</span>
            <span className="text-zinc-600">/</span>
            <span className="text-[#A855F7] font-semibold">LMS Platforms</span>
            <span className="text-zinc-600">/</span>
            <span className="text-[#A855F7] font-semibold">Social Media Marketing</span>
          </div>

          <div className="hero-fade-item flex flex-wrap items-center gap-4 mb-6">
            <Magnetic strength={0.22}>
              <ParticleDissolveButton
                href="#work"
                ariaLabel="Explore My Work"
                animateOnMount={false}
                className="transition-transform duration-300 hover:scale-[1.03] active:scale-95"
                buttonClassName="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#873EF9] to-[#A855F7] px-7 py-3.5 text-xs sm:text-sm font-mono uppercase tracking-wider text-white font-semibold shadow-[0_0_28px_rgba(135,62,249,0.45)] hover:shadow-[0_0_40px_rgba(168,85,247,0.65)] transition-all duration-200 cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </ParticleDissolveButton>
            </Magnetic>

            <Magnetic strength={0.22}>
              <ParticleDissolveButton
                href="#contact"
                ariaLabel="Let's Connect"
                animateOnMount={false}
                className="transition-transform duration-300 hover:scale-[1.03] active:scale-95"
                buttonClassName="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-transparent px-7 py-3.5 text-xs sm:text-sm font-mono uppercase tracking-wider text-white hover:border-[#A855F7] hover:bg-[#160B2D]/70 transition-all duration-200 backdrop-blur-md cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#A855F7] group-hover:scale-110 transition-transform" />
                <span>Let&apos;s Connect</span>
              </ParticleDissolveButton>
            </Magnetic>
          </div>

          <div
            className="hero-fade-item inline-flex items-center gap-2.5 text-xs font-mono text-zinc-400"
            style={{ fontFamily: '"Fragment Mono", monospace' }}
          >
            <MapPin className="h-3.5 w-3.5 text-[#A855F7]" />
            <span>Ahmedabad, Gujarat, India</span>
            <span className="text-zinc-600">·</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for Client Projects &amp; Leadership
            </span>
          </div>
        </div>

        {/* Right Sculptural Typographic & Kinetic Orbital Composition (No Boxed Card) */}
        <div ref={sculptureRef} className="lg:col-span-4 relative flex flex-col items-start lg:items-end justify-center will-change-transform">
          <div
            aria-hidden="true"
            className="hero-ring-slow hidden lg:block absolute -right-12 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-dashed border-[#873EF9]/25 pointer-events-none"
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-[#A855F7] shadow-[0_0_16px_#A855F7]" />
          </div>

          <div className="relative z-10 flex flex-col items-start lg:items-end text-left lg:text-right space-y-6">
            <div className="hero-sculpture-item">
              <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#A855F7] block mb-1">
                IT Team Leader
              </span>
              <div
                className="text-4xl sm:text-5xl text-white leading-[0.98]"
                style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic", fontWeight: 500 }}
              >
                Full Stack
                <span className="block text-zinc-300">Developer</span>
              </div>
            </div>

            <div className="hero-sculpture-item w-48 h-[1px] bg-gradient-to-r from-transparent via-[#A855F7]/60 to-[#873EF9]" />

            <div className="hero-sculpture-item flex items-center gap-8 font-mono">
              <div>
                <div className="text-3xl sm:text-4xl text-white" style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}>
                  40+
                </div>
                <div className="text-[10.5px] uppercase tracking-widest text-zinc-400">Live Sites</div>
              </div>
              <div className="h-8 w-[1px] bg-white/15" />
              <div>
                <div className="text-3xl sm:text-4xl text-[#A855F7]" style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}>
                  10+
                </div>
                <div className="text-[10.5px] uppercase tracking-widest text-zinc-400">Odoo Apps</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="relative z-20 mt-4 flex flex-col items-center justify-center gap-1.5 group cursor-pointer"
        aria-label="Scroll Down"
      >
        <div className="w-5 h-7 rounded-full border-2 border-zinc-500 group-hover:border-[#A855F7] flex items-start justify-center pt-1 transition-colors">
          <motion.div
            animate={{ y: [0, 6, 0], opacity: [1, 0.45, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-1 h-2 rounded-full bg-zinc-300 group-hover:bg-[#A855F7] transition-colors"
          />
        </div>
        <span
          className="text-[10px] tracking-[0.24em] text-zinc-400 group-hover:text-white uppercase font-mono transition-colors"
          style={{ fontFamily: '"Space Mono", monospace' }}
        >
          SCROLL DOWN
        </span>
      </a>
    </section>
  );
}

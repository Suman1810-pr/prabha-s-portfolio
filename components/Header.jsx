"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Code2,
  LayoutGrid,
  Briefcase,
  FileText,
  Mail,
  X,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";
import Magnetic from "./Magnetic";
import ParticleDissolveButton from "./ParticleDissolveButton";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home", icon: Home },
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "skills", label: "Skills", href: "#skills", icon: Code2 },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  { id: "work", label: "Projects", href: "#work", icon: FileText },
  { id: "services", label: "Services", href: "#services", icon: LayoutGrid },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
];

const MOBILE_MENU_LINKS = NAV_LINKS;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const ids = ["home", "about", "skills", "experience", "work", "services", "contact"];
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));

      // Sticky sections keep intersecting the viewport after being passed, so an
      // IntersectionObserver cannot reliably track the active section on scroll-up.
      // Instead pick the last (topmost-stacked) section that covers the marker line.
      const marker = window.innerHeight * 0.4;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > 0) current = id;
      }
      if (y >= maxScroll - 4) current = "contact";
      setActiveId(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    lockScroll("nav-drawer");
    return () => unlockScroll("nav-drawer");
  }, [isOpen]);

  const scrollToHref = (id, href) => {
    setActiveId(id);
    setIsOpen(false);
    const el = document.querySelector(href);
    if (!el) return;
    if (window.lenis) {
      window.lenis.start?.();
      window.lenis.scrollTo(el, { offset: 0, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[110] w-full transition-all duration-300 ${
          isScrolled
            ? "border-b border-[#873EF9]/25 bg-[#09080D]/90 backdrop-blur-2xl shadow-[0_10px_30px_rgba(9,8,13,0.45)]"
            : "border-b border-white/5 bg-[#09080D]/55 backdrop-blur-md"
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#873EF9] via-[#A855F7] to-[#EEE7F8] pointer-events-none transition-opacity duration-300"
          style={{
            transform: `scaleX(${scrollProgress})`,
            opacity: isScrolled ? 0.95 : 0,
          }}
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12 py-3">
          {/* Personal Brand Logo */}
          <Magnetic strength={0.18}>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToHref("home", "#home");
              }}
              className="group relative flex items-center gap-2 text-white"
            >
              <span
                className="text-xl sm:text-2xl tracking-tight text-white"
                style={{
                  fontFamily: '"Fraunces", serif',
                  fontWeight: 500,
                  fontStyle: "italic",
                }}
              >
                Prabha <span className="text-[#A855F7]">Parmar</span>
              </span>
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-gradient-to-r from-[#873EF9] to-[#A855F7] transition-all duration-300 group-hover:w-full" />
            </a>
          </Magnetic>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-[#160B2D]/60 px-2 py-1 backdrop-blur-md">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHref(item.id, item.href);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-colors duration-200 ${
                    isActive ? "text-white font-semibold" : "text-zinc-300 hover:text-white"
                  }`}
                  style={{ fontFamily: '"Fragment Mono", monospace' }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#873EF9]/35 border border-[#A855F7]/50 shadow-[0_0_15px_rgba(135,62,249,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Resume + Mobile/Drawer Menu */}
          <div className="flex items-center gap-3">
            <Magnetic strength={0.2}>
              <ParticleDissolveButton
                text="RESUME"
                href="/resume.pdf"
                download="Prabha_Parmar_Resume.pdf"
                animateOnMount={false}
              />
            </Magnetic>

            <Magnetic strength={0.24}>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close Menu" : "Open Menu"}
                aria-expanded={isOpen}
                aria-controls="quick-navigation-drawer"
                className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#873EF9] to-[#A855F7] text-white shadow-[0_0_20px_rgba(135,62,249,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                {isOpen ? (
                  <X className="h-4.5 w-4.5 stroke-[2.5]" />
                ) : (
                  <div className="flex flex-col items-end justify-center gap-1 w-4.5">
                    <span className="h-[2px] w-4.5 rounded-full bg-white transition-all duration-300" />
                    <span className="h-[2px] w-3 rounded-full bg-white transition-all duration-300 group-hover:w-4.5" />
                    <span className="h-[2px] w-4.5 rounded-full bg-white transition-all duration-300" />
                  </div>
                )}
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* Slide-out Mobile / Quick Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[120] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              id="quick-navigation-drawer"
              key="sidebar-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 h-full w-full max-w-sm bg-[#09080D] border-l border-[#873EF9]/30 shadow-[-20px_0_60px_rgba(0,0,0,0.9)] flex flex-col justify-between overflow-y-auto p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-5 mb-4 border-b border-white/10">
                <span
                  className="text-xl text-white"
                  style={{ fontFamily: '"Fraunces", serif', fontWeight: 500, fontStyle: "italic" }}
                >
                  Prabha <span className="text-[#A855F7]">Parmar</span>
                </span>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#873EF9] text-white hover:bg-[#A855F7] transition-colors cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <nav className="flex flex-col gap-2 my-auto py-2">
                {MOBILE_MENU_LINKS.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = activeId === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + idx * 0.035, duration: 0.35 }}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToHref(item.id, item.href);
                      }}
                      className={`group flex items-center justify-between rounded-xl px-4 py-3 border transition-all duration-200 ${
                        isActive
                          ? "bg-[#160B2D] border-[#873EF9]/60 text-white"
                          : "bg-white/[0.02] border-white/10 text-zinc-300 hover:border-[#A855F7]/50 hover:bg-[#160B2D]/60 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`h-4 w-4 ${isActive ? "text-[#A855F7]" : "text-zinc-400 group-hover:text-[#A855F7]"}`} />
                        <span className="text-xs font-mono uppercase tracking-widest">{item.label}</span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-[#A855F7] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </motion.a>
                  );
                })}
              </nav>

              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    window.dispatchEvent(new Event("prabha:replay-intro"));
                  }}
                  className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-zinc-400 hover:text-[#A855F7] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay Intro</span>
                </button>
                <span className="text-[10px] font-mono text-zinc-500">Ahmedabad, IN</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

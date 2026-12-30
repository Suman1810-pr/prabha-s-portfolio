"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Database, Cpu, Layers, Server, ArrowUpRight } from "lucide-react";
import { RevealWords } from "./RevealText";
import SectionBackdrop from "./SectionBackdrop";
import { drawHairline, revealWhenVisible, isReducedMotion } from "@/lib/gsap";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";

const SKILL_CATEGORIES = [
  {
    num: "01",
    id: "backend",
    category: "Backend",
    icon: Cpu,
    items: ["Python", "Django", "Django REST Framework", "FastAPI"],
  },
  {
    num: "02",
    id: "frontend",
    category: "Frontend",
    icon: Code2,
    items: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  {
    num: "03",
    id: "database",
    category: "Database",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "Prisma"],
  },
  {
    num: "04",
    id: "tools",
    category: "Tools & Infrastructure",
    icon: Server,
    items: ["Docker", "Redis", "Celery", "Git", "GitLab", "AWS"],
  },
  {
    num: "05",
    id: "other",
    category: "Other",
    icon: Layers,
    items: ["Node.js", "Express.js", "REST APIs"],
  },
];

const FILTER_TABS = ["All", "Backend", "Frontend", "Database", "Tools & Infrastructure", "Other"];

export default function Skills() {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState("All");
  const [hoveredRow, setHoveredRow] = useState(null);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  const visibleCategories = useMemo(() => {
    if (activeTab === "All") return SKILL_CATEGORIES;
    return SKILL_CATEGORIES.filter((c) => c.category === activeTab);
  }, [activeTab]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotion()) return;
    const cleanups = [
      drawHairline(el, ".skills-rule"),
      revealWhenVisible(el, ".skills-word", { y: 26, opacity: 0.14 }, 0.045),
      revealWhenVisible(el, ".skill-row", { x: -20, opacity: 0.15 }, 0.06),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const handleRowMove = (e) => {
    if (!finePointer || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative z-20 w-full bg-[#09080D] text-white py-14 sm:py-20 rounded-t-[32px] sm:rounded-t-[44px] border-t border-[#873EF9]/30 shadow-[0_-25px_60px_rgba(9,8,13,0.35)] overflow-hidden"
      style={{
        background: "radial-gradient(ellipse 85% 65% at 50% 0%, #160B2D 0%, #09080D 70%)",
      }}
    >
      <SectionBackdrop
        src="/images/backgrounds/skills-bg.jpg"
        variant="dark"
        imageClassName="opacity-45 object-center"
        scrimClassName="bg-gradient-to-b from-[#09080D]/80 via-[#09080D]/60 to-[#09080D]/90"
      />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#873EF9]/40 bg-[#160B2D]/80 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] animate-pulse" />
              <span className="text-[10.5px] uppercase tracking-widest text-[#EEE7F8] font-mono">02 / TECHNICAL SKILLS</span>
            </div>

            <h2
              className="text-left tracking-tight leading-[1.1]"
              style={{
                fontFamily: '"Fraunces", serif',
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: "clamp(28px, 3.8vw, 46px)",
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
              }}
            >
              <RevealWords text="Technology" wordClassName="skills-word" />{" "}
              <span className="text-[#A855F7]">
                <RevealWords text="Stack & Depth." wordClassName="skills-word" />
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/10 self-start lg:self-end">
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-3 py-1 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                    active ? "text-white font-semibold" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#873EF9] to-[#A855F7]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full">
          <div className="skills-rule h-[1px] w-full bg-white/15" />
          {visibleCategories.map((group) => {
            const Icon = group.icon;
            const isHovered = hoveredRow === group.id;
            return (
              <div key={group.id}>
                <div
                  onMouseEnter={() => setHoveredRow(group.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  onPointerMove={handleRowMove}
                  style={{
                    backgroundImage: isHovered
                      ? "radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(135, 62, 249, 0.16), transparent 70%)"
                      : undefined,
                  }}
                  className="skill-row group relative py-5 sm:py-6 px-2 sm:px-3 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-center transition-all duration-300"
                >
                  <div className="lg:col-span-4 flex items-center gap-3.5 group-hover:translate-x-2 transition-transform duration-300">
                    <span className="text-xs font-mono text-[#A855F7] font-semibold tracking-widest">{group.num}</span>
                    <Icon className="w-4 h-4 text-zinc-400 group-hover:text-[#A855F7] transition-colors shrink-0" />
                    <h3
                      className="text-xl sm:text-2xl font-medium text-white group-hover:text-[#A855F7] transition-colors"
                      style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}
                    >
                      {group.category}
                    </h3>
                  </div>

                  <div className="lg:col-span-7 flex flex-wrap items-baseline gap-x-3.5 gap-y-1.5">
                    {group.items.map((item, idx) => (
                      <React.Fragment key={item}>
                        <span className="text-sm sm:text-lg font-mono text-zinc-200 group-hover:text-white hover:!text-[#A855F7] transition-colors">
                          {item}
                        </span>
                        {idx < group.items.length - 1 && <span className="text-[#873EF9]/70 select-none">/</span>}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="hidden lg:flex lg:col-span-1 justify-end text-zinc-600 group-hover:text-[#A855F7] group-hover:translate-x-1 transition-all">
                    <ArrowUpRight className="w-4.5 h-4.5" />
                  </div>
                </div>
                <div className="skills-rule h-[1px] w-full bg-white/15" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

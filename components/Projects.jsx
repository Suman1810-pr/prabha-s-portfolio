"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, Cpu, Server, Globe2, Building2, X, Eye, ExternalLink, Github } from "lucide-react";
import { RevealWords } from "./RevealText";
import Magnetic from "./Magnetic";
import ParticleDissolveButton from "./ParticleDissolveButton";
import SectionBackdrop from "./SectionBackdrop";
import { projects } from "@/data/content";
import { drawHairline, revealWhenVisible, wipeClipPath, isReducedMotion } from "@/lib/gsap";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

const projectIcons = {
  "40+": Globe2,
  LMS: Layers,
  "10+": Cpu,
  MIG: Server,
};

const projectMetrics = {
  "40+": "40+ Production Deployments · 99.9% Uptime",
  LMS: "Full SaaS Architecture · Role-Based RBAC",
  "10+": "Custom Odoo ORM · Automated PDF & Workflows",
  MIG: "Legacy PHP to Django · 60% Faster Query Times",
};

function ShowcaseVisual({ item, Icon, index, onOpen }) {
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  const handleMove = (e) => {
    if (!finePointer || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Open case study: ${item.title}`}
      data-cursor="VIEW"
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      onPointerMove={handleMove}
      className="project-visual-wipe group/vis relative w-full h-[210px] sm:h-[245px] overflow-hidden bg-gradient-to-br from-[#160B2D] via-[#120826] to-[#09080D] border border-[#873EF9]/25 cursor-pointer"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/vis:opacity-100 transition-opacity duration-300"
        style={{
          background: "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(168, 85, 247, 0.25), transparent 70%)",
        }}
      />

      <div className="relative w-full h-full flex flex-col justify-between p-6 transition-transform duration-700 ease-out group-hover/vis:scale-[1.05]">
        {item.image && (
          <>
            <img
              src={item.image}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-65 group-hover/vis:opacity-80 transition-opacity duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#09080D]/92 via-[#09080D]/45 to-[#160B2D]/45"
            />
          </>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(168,85,247,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.28) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[10.5px] font-mono uppercase tracking-[0.22em] text-[#A855F7]">
            CASE 0{index + 1} // {item.initials}
          </span>
          <div className="h-9 w-9 rounded-full border border-[#A855F7]/40 bg-white/5 flex items-center justify-center text-[#EEE7F8] group-hover/vis:bg-[#873EF9] transition-colors">
            <Icon className="w-4 h-4" />
          </div>
        </div>

        <div className="relative z-10 my-auto flex items-baseline justify-between gap-4">
          <div
            className="text-5xl sm:text-6xl font-semibold text-white/95 leading-none select-none"
            style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}
          >
            {item.initials}
          </div>
          <span className="text-[11px] font-mono text-zinc-300 text-right truncate max-w-[210px]">{item.category}</span>
        </div>

        <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/10 text-[11px] font-mono text-zinc-300">
          <span className="truncate">{projectMetrics[item.initials] || "Production System"}</span>
          <span className="inline-flex items-center gap-1 text-[#A855F7] shrink-0 group-hover/vis:translate-x-1 transition-transform">
            <span>Inspect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    lockScroll("project-modal");
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unlockScroll("project-modal");
    };
  }, [selectedProject]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotion()) return;

    const cleanups = [
      drawHairline(el, ".proj-rule"),
      wipeClipPath(el, ".project-visual-wipe"),
      revealWhenVisible(el, ".proj-word", { y: 26, opacity: 0.14 }, 0.045),
      revealWhenVisible(el, ".project-copy", { y: 26, opacity: 0.14 }, 0.08),
    ];

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative z-20 w-full bg-[#09080D] text-white py-14 sm:py-20 rounded-t-[32px] sm:rounded-t-[44px] border-t border-[#873EF9]/30 shadow-[0_-25px_60px_rgba(9,8,13,0.35)] overflow-hidden"
      style={{
        background: "radial-gradient(ellipse 85% 65% at 50% 0%, #160B2D 0%, #09080D 72%)",
      }}
    >
      <SectionBackdrop
        src="/images/backgrounds/projects-bg.jpg"
        variant="dark"
        imageClassName="opacity-50 object-center"
        scrimClassName="bg-gradient-to-b from-[#09080D]/75 via-[#09080D]/50 to-[#09080D]/85"
      />
      <span id="portfolio" className="sr-only" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#873EF9]/40 bg-[#160B2D]/80 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] animate-pulse" />
              <span className="text-[10.5px] uppercase tracking-widest text-[#EEE7F8] font-mono">04 / SELECTED WORK</span>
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
              <RevealWords text="Engineering Proof That" wordClassName="proj-word" />{" "}
              <span className="text-[#A855F7]">
                <RevealWords text="Drives Revenue." wordClassName="proj-word" />
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs text-zinc-300 font-mono">
            40+ deployed commercial platforms, custom Odoo ERP modules, and PHP-to-Django migrations.
          </p>
        </div>

        <div className="space-y-9 sm:space-y-12">
          {projects.items.map((item, idx) => {
            const Icon = projectIcons[item.initials] || Globe2;
            const metric = projectMetrics[item.initials] || "Production Delivery";
            const reverse = idx % 2 === 1;

            return (
              <div key={idx}>
                <div className="proj-rule h-[1px] w-full bg-white/15 mb-8 sm:mb-10" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                    <ShowcaseVisual
                      item={item}
                      Icon={Icon}
                      index={idx}
                      onOpen={() => setSelectedProject({ ...item, Icon, metric })}
                    />
                  </div>

                  <div className={`project-copy lg:col-span-6 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#A855F7] mb-2">
                      <span>0{idx + 1}</span>
                      <span className="h-[1px] w-6 bg-[#873EF9]/60" />
                      <span>{item.category.split("·")[0].trim()}</span>
                    </div>

                    <h3
                      className="text-2xl sm:text-3xl font-medium text-white mb-2.5 leading-tight"
                      style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}
                    >
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed mb-4 font-mono">{item.description}</p>

                    {item.clients && item.clients.length > 0 && (
                      <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-[#EEE7F8]">
                        <span className="inline-flex items-center gap-1 text-zinc-400">
                          <Building2 className="w-3 h-3 text-[#A855F7]" />
                          Clients:
                        </span>
                        {item.clients.map((c, cIdx) => (
                          <React.Fragment key={cIdx}>
                            <span>{c}</span>
                            {cIdx < item.clients.length - 1 && <span className="text-[#873EF9]">·</span>}
                          </React.Fragment>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 py-2.5 border-y border-white/10 mb-5 text-[11.5px] font-mono text-zinc-200">
                      {item.techStack.map((tech, tIdx) => (
                        <React.Fragment key={tIdx}>
                          <span>{tech}</span>
                          {tIdx < item.techStack.length - 1 && <span className="text-zinc-600">/</span>}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <Magnetic strength={0.2}>
                        <ParticleDissolveButton
                          href="#contact"
                          ariaLabel={`Discuss Scope for ${item.title}`}
                          animateOnMount={false}
                          buttonClassName="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#873EF9] to-[#A855F7] text-white text-[11px] font-semibold uppercase tracking-wider shadow-[0_6px_18px_rgba(135,62,249,0.35)] hover:scale-[1.03] transition-all cursor-pointer"
                          buttonStyle={{ fontFamily: '"Fragment Mono", monospace' }}
                        >
                          <span>Discuss Scope</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </ParticleDissolveButton>
                      </Magnetic>

                      <button
                        type="button"
                        onClick={() => setSelectedProject({ ...item, Icon, metric })}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-[#A855F7] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Case Study</span>
                      </button>

                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#A855F7] hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live</span>
                        </a>
                      )}
                      {item.githubUrl && (
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-zinc-200 hover:underline"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl rounded-3xl border border-[#873EF9]/50 bg-[#09080D] text-white p-6 sm:p-9 shadow-[0_0_70px_rgba(135,62,249,0.35)] overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-start justify-between gap-4 mb-5 pb-4 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#A855F7] block mb-1">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-medium text-white" style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}>
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-[#A855F7] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedProject.image && (
                <div className="relative h-40 sm:h-48 w-full overflow-hidden rounded-2xl border border-[#873EF9]/30 mb-5">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09080D]/70 via-transparent to-transparent" />
                </div>
              )}

              <div className="p-3.5 rounded-2xl bg-[#160B2D] border border-[#873EF9]/40 mb-5 flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs sm:text-sm font-mono text-zinc-100">{selectedProject.metric}</span>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-5 font-mono">{selectedProject.description}</p>

              {selectedProject.clients && selectedProject.clients.length > 0 && (
                <div className="mb-5">
                  <span className="text-[10.5px] uppercase tracking-wider text-zinc-400 font-mono block mb-2">Delivered For Enterprises</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.clients.map((client, cIdx) => (
                      <span
                        key={cIdx}
                        className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/15 text-xs font-mono text-zinc-200"
                      >
                        {client}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-7">
                <span className="text-[10.5px] uppercase tracking-wider text-zinc-400 font-mono block mb-2">
                  Architecture &amp; Technology Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-[#873EF9]/30 text-[#EEE7F8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-xl border border-white/15 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-[#873EF9] to-[#A855F7] text-white text-xs font-semibold uppercase tracking-wider"
                >
                  <span>Discuss Similar Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

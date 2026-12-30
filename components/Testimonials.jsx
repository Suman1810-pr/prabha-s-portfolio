"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, CheckCircle2 } from "lucide-react";
import { testimonials } from "@/data/content";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative z-20 w-full min-h-screen bg-[#000000] text-[#ECEEF1] py-16 sm:py-24 rounded-t-[32px] sm:rounded-t-[44px] border-t border-[#AD49E1]/30 shadow-[0_-25px_60px_rgba(0,0,0,0.95)] overflow-hidden flex items-center justify-center"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-[#7A1CAC]/15 via-[#2E073F]/10 to-transparent blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col items-start mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-purple-950/30 backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#AD49E1] animate-pulse" />
            <span className="text-[11px] uppercase tracking-widest text-[#EBD3F8] font-mono">05 / CLIENT & TEAM TESTIMONIALS</span>
          </div>

          <h2
            className="text-left tracking-tight leading-[1.15] max-w-3xl"
            style={{
              fontFamily: '"Fraunces", serif',
              fontWeight: 500,
              fontStyle: "italic",
              fontOpticalSizing: "auto",
              fontSize: "clamp(28px, 4vw, 48px)",
              color: "#ECEEF1",
              letterSpacing: "-0.015em",
            }}
          >
            Endorsed by Engineering Leads,{" "}
            <span className="drop-shadow-[0_0_30px_rgba(173,73,225,0.4)]" style={{ color: "#AD49E1" }}>
              Founders & Enterprise Partners.
            </span>
          </h2>

          <p
            className="mt-3 max-w-2xl text-left"
            style={{
              fontFamily: '"Fraunces", serif',
              fontWeight: 500,
              fontStyle: "italic",
              fontOpticalSizing: "auto",
              fontSize: "clamp(15px, 1.8vw, 19px)",
              color: "#ECEEF1",
              letterSpacing: "-0.015em",
              lineHeight: 1.5,
              opacity: 0.88,
            }}
          >
            Real feedback from consultancy leadership, corporate clients, and project directors across 40+ deployed web solutions and custom
            Odoo ERP workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-white/10">
          {testimonials.items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.25, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className={`group p-8 sm:p-12 border-b border-white/10 flex flex-col justify-between ${
                idx % 2 === 0 ? "md:border-r border-white/10" : ""
              } hover:bg-white/[0.015] transition-colors duration-150`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-[#AD49E1]">
                    {[...Array(item.rating || 5)].map((_, sIdx) => (
                      <Star key={sIdx} className="w-3.5 h-3.5 fill-[#AD49E1] stroke-none" />
                    ))}
                  </div>

                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest px-2.5 py-1 rounded-full border border-white/10 font-mono">
                    {item.project}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-zinc-200 mb-8 leading-relaxed font-mono" style={{ opacity: 0.95 }}>
                  &ldquo;{item.content}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-purple-950/80 border border-purple-500/40 flex items-center justify-center text-[#AD49E1] font-semibold text-xs shadow-[0_0_15px_rgba(173,73,225,0.25)]">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4
                      className="text-sm sm:text-base font-medium text-white group-hover:text-purple-300 transition-colors"
                      style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}
                    >
                      {item.name}
                    </h4>
                    <p className="text-xs text-zinc-400 font-mono">
                      {item.role} · <span className="text-zinc-500">{item.company}</span>
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Lead</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

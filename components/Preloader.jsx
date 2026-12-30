"use client";

import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";
import { gsap, isReducedMotion } from "@/lib/gsap";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

const INTRO_SESSION_KEY = "prabha_portfolio_intro_seen_v1";
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Preloader({ onComplete }) {
  const [phase, setPhase] = useState("smoke"); // smoke | text | fadeout | done
  const [progress, setProgress] = useState(0);
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const bgRef = useRef(null);
  const textGroupRef = useRef(null);
  const welcomeRef = useRef(null);
  const nameRef = useRef(null);
  const roleRef = useRef(null);
  const lineRef = useRef(null);
  const completedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {}
    setPhase("done");
    onComplete?.();
  }, [onComplete]);

  useIsomorphicLayoutEffect(() => {
    try {
      const seen = sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
      if (seen || isReducedMotion()) {
        finishIntro();
      }
    } catch {}
  }, [finishIntro]);

  // Prevent scrolling behind the intro overlay while it is active
  const introActive = phase !== "done";
  useEffect(() => {
    if (!introActive) return undefined;
    lockScroll("preloader");
    return () => unlockScroll("preloader");
  }, [introActive]);

  useEffect(() => {
    const handleReplay = () => {
      if (isReducedMotion()) return;
      completedRef.current = false;
      setProgress(0);
      setPhase("smoke");
    };
    window.addEventListener("prabha:replay-intro", handleReplay);
    return () => window.removeEventListener("prabha:replay-intro", handleReplay);
  }, []);

  // Hard safety fallback so the preloader can never hang in any environment
  useEffect(() => {
    if (phase === "done") return;
    const safety = setTimeout(finishIntro, 5200);
    return () => clearTimeout(safety);
  }, [phase, finishIntro]);

  useEffect(() => {
    if (phase === "done") return;

    if (phase === "smoke") {
      const canvas = canvasRef.current;
      if (!canvas) {
        setProgress(100);
        setPhase("text");
        return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setProgress(100);
        setPhase("text");
        return;
      }

      let raf = 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const resize = () => {
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);

      const width = () => window.innerWidth;
      const height = () => window.innerHeight;

      const BLUE_PALETTE = [
        "rgba(37, 99, 235, 0.44)",
        "rgba(56, 189, 248, 0.40)",
        "rgba(96, 165, 250, 0.34)",
      ];
      const PINK_PALETTE = [
        "rgba(236, 72, 153, 0.44)",
        "rgba(244, 114, 182, 0.40)",
        "rgba(168, 85, 247, 0.34)",
      ];

      const plumes = Array.from({ length: 42 }, (_, i) => {
        const isPink = i % 2 === 1;
        const depth = 0.5 + Math.random() * 0.85;
        return {
          delay: (i / 42) * 0.35 + Math.random() * 0.08,
          yBase: 0.14 + Math.random() * 0.72,
          amp: (24 + Math.random() * 68) * depth,
          freq: 1.4 + Math.random() * 2.1,
          phaseOffset: Math.random() * Math.PI * 2,
          radius: (95 + Math.random() * 145) * depth,
          speedMul: 0.92 + Math.random() * 0.28,
          color: isPink ? PINK_PALETTE[i % PINK_PALETTE.length] : BLUE_PALETTE[i % BLUE_PALETTE.length],
        };
      });

      const embers = Array.from({ length: 50 }, (_, i) => ({
        delay: Math.random() * 0.45,
        yBase: 0.1 + Math.random() * 0.8,
        amp: 14 + Math.random() * 44,
        freq: 2 + Math.random() * 2.8,
        phaseOffset: Math.random() * Math.PI * 2,
        size: 1.4 + Math.random() * 2.4,
        speedMul: 0.95 + Math.random() * 0.4,
        color: i % 2 === 0 ? "#38BDF8" : "#F472B6",
      }));

      const duration = 1750;
      const startTime = performance.now();

      const draw = (now) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        setProgress(Math.round(t * 70));
        const w = width();
        const h = height();

        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.globalCompositeOperation = "screen";

        for (const p of plumes) {
          const localT = Math.max(0, Math.min(1, (t - p.delay) / (1 - p.delay)));
          if (localT <= 0) continue;

          const easeX = 0.5 - 0.5 * Math.cos(Math.PI * localT);
          const x = -p.radius * 1.4 + easeX * (w + p.radius * 2.8) * p.speedMul;
          const waveY =
            Math.sin(localT * Math.PI * p.freq + p.phaseOffset) * p.amp +
            Math.cos(localT * Math.PI * 1.3 + p.phaseOffset) * (p.amp * 0.35);
          const y = p.yBase * h + waveY;

          const alphaEnv = Math.sin(Math.PI * Math.min(1, localT));
          if (alphaEnv <= 0.01) continue;

          const r = p.radius * (0.78 + 0.45 * Math.sin(localT * Math.PI));
          const grad = ctx.createRadialGradient(x, y, r * 0.05, x, y, r);
          grad.addColorStop(0, p.color);
          grad.addColorStop(0.45, p.color.replace(/[\d.]+\)$/, `${(0.22 * alphaEnv).toFixed(3)})`));
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");

          ctx.globalAlpha = alphaEnv * 0.95;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(x, y, r * 1.35, r * 0.85, Math.sin(localT * 2 + p.phaseOffset) * 0.25, 0, Math.PI * 2);
          ctx.fill();
        }

        for (const e of embers) {
          const localT = Math.max(0, Math.min(1, (t - e.delay) / (1 - e.delay)));
          if (localT <= 0) continue;

          const x = -20 + localT * (w + 60) * e.speedMul;
          const y = e.yBase * h + Math.sin(localT * Math.PI * e.freq + e.phaseOffset) * e.amp;
          const alphaEnv = Math.sin(Math.PI * localT);

          ctx.globalAlpha = alphaEnv * 0.85;
          ctx.fillStyle = e.color;
          ctx.shadowColor = e.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(x, y, e.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();

        if (t < 1) {
          raf = requestAnimationFrame(draw);
        } else {
          setPhase("text");
        }
      };

      raf = requestAnimationFrame(draw);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
      };
    }

    if (phase === "text") {
      const ctx = gsap.context(() => {
        const counterObj = { val: 70 };
        const tl = gsap.timeline({
          onComplete: () => setPhase("fadeout"),
        });

        tl.to(counterObj, {
          val: 100,
          duration: 1.15,
          ease: "power2.out",
          onUpdate: () => setProgress(Math.round(counterObj.val)),
        });

        tl.to(bgRef.current, { opacity: 1, duration: 0.65, ease: "power2.out" }, 0);
        tl.fromTo(lineRef.current, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.55, ease: "power3.out" }, 0.1);

        const welcomeChars = welcomeRef.current?.querySelectorAll(".intro-char") || [];
        tl.fromTo(
          welcomeChars,
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 0.02, duration: 0.6, ease: "power4.out" },
          0.18,
        );

        tl.fromTo(
          nameRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
          0.48,
        );

        tl.fromTo(
          roleRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 0.9, duration: 0.55, ease: "power3.out" },
          0.65,
        );

        tl.to({}, { duration: 0.65 });
      }, rootRef);

      return () => ctx.revert();
    }

    if (phase === "fadeout") {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: finishIntro,
        });

        tl.to(textGroupRef.current, {
          y: -26,
          opacity: 0,
          duration: 0.38,
          ease: "power3.in",
        }).to(
          rootRef.current,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.68,
            ease: "power4.inOut",
          },
          "-=0.12",
        );
      }, rootRef);

      return () => ctx.revert();
    }
  }, [phase, finishIntro]);

  if (phase === "done") return null;

  const welcomeText = "WELCOME TO MY PORTFOLIO";

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Portfolio Introduction"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#09080D] select-none"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(135, 62, 249, 0.34) 0%, rgba(22, 11, 45, 0.92) 45%, #09080D 100%)",
        }}
      />

      <canvas
        ref={canvasRef}
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          phase === "smoke" ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={textGroupRef}
        className={`relative z-20 flex flex-col items-center justify-center px-6 text-center w-full max-w-5xl mx-auto transition-opacity duration-300 ${
          phase === "text" || phase === "fadeout" ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute -inset-16 bg-gradient-to-r from-[#38BDF8]/15 via-[#A855F7]/25 to-[#EC4899]/15 blur-3xl rounded-full pointer-events-none" />

        <div
          ref={lineRef}
          className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#A855F7] to-transparent mb-5 origin-center opacity-0"
        />

        <div
          ref={welcomeRef}
          className="overflow-hidden mb-3"
          style={{
            fontFamily: '"Big Shoulders Display", "Big Shoulders", sans-serif',
            fontSize: "clamp(18px, 2.6vw, 26px)",
            fontWeight: 900,
            textTransform: "uppercase",
            color: "#FFFFFF",
            lineHeight: 1.2,
            letterSpacing: "0.14em",
          }}
        >
          {welcomeText.split("").map((ch, idx) => (
            <span key={idx} className="inline-block overflow-hidden">
              <span className="intro-char inline-block opacity-0">{ch === " " ? "\u00A0" : ch}</span>
            </span>
          ))}
        </div>

        <h1
          ref={nameRef}
          className="opacity-0 text-center drop-shadow-[0_0_35px_rgba(168,85,247,0.45)]"
          style={{
            fontFamily: '"Rushblade", "Fraunces", sans-serif',
            fontSize: "clamp(46px, 8.5vw, 86px)",
            fontWeight: 400,
            textTransform: "uppercase",
            color: "#FFFFFF",
            lineHeight: 1.0,
            letterSpacing: "0.04em",
          }}
        >
          PRABHA PARMAR
        </h1>

        <p
          ref={roleRef}
          className="opacity-0 mt-3 max-w-4xl text-center text-[#EEE7F8]"
          style={{
            fontFamily: '"Big Shoulders Display", "Big Shoulders", sans-serif',
            fontSize: "clamp(18px, 3vw, 32px)",
            fontWeight: 900,
            textTransform: "uppercase",
            lineHeight: 1.15,
            letterSpacing: "0.1em",
          }}
        >
          FULL STACK DEVELOPER | PYTHON &amp; NEXT.JS
        </p>
      </div>

      <div
        className="absolute bottom-6 left-6 z-30 flex items-center gap-3 text-[11px] font-mono tracking-[0.22em] text-zinc-400"
        style={{ fontFamily: '"Fragment Mono", monospace' }}
      >
        <span className="text-[#A855F7] font-semibold">{String(progress).padStart(2, "0")}%</span>
        <span className="hidden sm:inline-block h-[1px] w-16 bg-white/15 overflow-hidden">
          <span
            className="block h-full bg-gradient-to-r from-[#38BDF8] via-[#A855F7] to-[#EC4899] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </span>
      </div>

      <button
        type="button"
        onClick={finishIntro}
        className="absolute bottom-6 right-6 z-30 px-3.5 py-1.5 rounded-full border border-white/15 bg-black/50 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-300 hover:text-white hover:border-[#A855F7]/60 transition-colors cursor-pointer"
        style={{ fontFamily: '"Fragment Mono", monospace' }}
      >
        Skip Intro →
      </button>
    </div>
  );
}

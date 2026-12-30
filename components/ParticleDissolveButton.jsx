"use client";

import React, { useRef, useEffect, useCallback } from "react";
import { Download } from "lucide-react";

const clamp01 = (value) => Math.max(0, Math.min(1, value));
const randomBetween = (min, max) => min + Math.random() * (max - min);

function easeOutQuad(t) {
  return 1 - (1 - t) * (1 - t);
}

function drawSquareParticle(context, particle, settings, now) {
  const age = now - particle.born;
  const lifeProgress = clamp01(age / particle.life);
  const frameDistance = age / (1000 / 60);
  const travel = particle.speed * frameDistance;
  const wave = settings.oscillation * Math.sin(frameDistance * ((Math.PI * 2) / 100));
  const cosine = Math.cos(particle.angle);
  const sine = Math.sin(particle.angle);
  const x = particle.startX + cosine * travel - sine * wave;
  const y = particle.startY + sine * travel + cosine * wave;
  const size = particle.size;

  context.save();
  context.globalAlpha = 1 - lifeProgress;
  context.translate(x, y);
  context.rotate(particle.angle + frameDistance * 0.08);
  context.fillStyle = particle.color;
  context.shadowColor = particle.color;
  context.shadowBlur = 8;
  context.beginPath();
  context.rect(-size / 2, -size / 2, size, size);
  context.fill();
  context.restore();
}

export default function ParticleDissolveButton({
  href,
  type = "button",
  disabled = false,
  download,
  target,
  rel,
  text = "RESUME",
  ariaLabel,
  children,
  className = "",
  buttonClassName,
  style = {},
  buttonStyle = {},
  onClick,
  animateOnMount = false,
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const clipRef = useRef(null);
  const buttonRef = useRef(null);
  const geometryRef = useRef(null);
  const particlesRef = useRef([]);
  const animationFrameRef = useRef(null);
  const animationTokenRef = useRef(0);
  const safetyTimerRef = useRef(null);
  const isAnimatingRef = useRef(false);

  const colors = ["#873EF9", "#A855F7", "#C084FC", "#EEE7F8", "#9333ea"];

  const baseSettings = {
    shape: "rectangle",
    drawStyle: "fill",
    duration: 440,
    size: 7.5,
    speed: 3.5,
    randomSpeed: true,
    amount: 3.5,
    oscillation: 18,
    colors,
  };

  const updateCanvasGeometry = useCallback(() => {
    const canvas = canvasRef.current;
    const button = buttonRef.current;
    if (!canvas || !button) return null;

    const rect = button.getBoundingClientRect();
    const padding = 64;
    const width = Math.max(1, Math.round(rect.width + padding * 2));
    const height = Math.max(1, Math.round(rect.height + padding * 2));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.style.top = `-${padding}px`;
    canvas.style.left = `-${padding}px`;

    const context = canvas.getContext("2d");
    if (context) {
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const geometry = {
      width,
      height,
      padding,
      buttonWidth: rect.width,
      buttonHeight: rect.height,
    };
    geometryRef.current = geometry;
    return geometry;
  }, []);

  const addParticles = useCallback((progress, progressDifference, now, settings) => {
    const geometry = geometryRef.current;
    if (!geometry || progressDifference <= 0) return;

    const { padding, buttonWidth, buttonHeight } = geometry;
    const x = padding + buttonWidth * progress;
    const requestedCount = Math.max(1, Math.floor(settings.amount * (progressDifference * 100 + 1)));
    const count = Math.min(requestedCount, 32);

    for (let i = 0; i < count; i++) {
      const particleSpeed = settings.randomSpeed ? randomBetween(-settings.speed / 2, settings.speed) : settings.speed;

      particlesRef.current.push({
        startX: x + (Math.random() - 0.5) * 6,
        startY: padding + Math.random() * buttonHeight,
        angle: Math.random() * Math.PI * 2,
        born: now,
        life: settings.duration * randomBetween(0.65, 1.1),
        speed: particleSpeed,
        size: settings.randomSpeed ? randomBetween(4, settings.size) : settings.size,
        color: settings.colors[Math.floor(Math.random() * settings.colors.length)],
      });
    }
  }, []);

  const triggerSweepAnimation = useCallback(() => {
    if (isAnimatingRef.current) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      if (clipRef.current) clipRef.current.style.opacity = "1";
      return;
    }

    isAnimatingRef.current = true;

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const clip = clipRef.current;
    if (!canvas || !context || !clip) {
      isAnimatingRef.current = false;
      return;
    }

    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);

    const token = ++animationTokenRef.current;
    const geometry = updateCanvasGeometry();
    if (!geometry) {
      isAnimatingRef.current = false;
      return;
    }

    clip.style.transition = "none";
    clip.style.opacity = "0";
    clip.style.visibility = "visible";
    canvas.style.display = "block";

    const duration = 400;
    const sweepSettings = { ...baseSettings, direction: "left", duration };

    particlesRef.current = [];
    const startTime = performance.now();
    let lastProgress = 0;
    let sweepComplete = false;
    let buttonRevealed = false;

    safetyTimerRef.current = setTimeout(() => {
      if (token !== animationTokenRef.current) return;
      if (clipRef.current) {
        clipRef.current.style.opacity = "1";
        clipRef.current.style.transition = "opacity 0.25s ease-out";
      }
    }, 600);

    const frame = (now) => {
      if (token !== animationTokenRef.current) return;
      const currentGeometry = geometryRef.current ?? geometry;
      const elapsed = now - startTime;
      const timelineProgress = clamp01(elapsed / duration);
      const easedProgress = easeOutQuad(timelineProgress);
      const difference = Math.abs(easedProgress - lastProgress);

      if (!sweepComplete) {
        addParticles(easedProgress, difference, now, sweepSettings);
        lastProgress = easedProgress;

        if (timelineProgress >= 1) {
          sweepComplete = true;
        }
      }

      if ((timelineProgress >= 0.85 || sweepComplete) && !buttonRevealed) {
        buttonRevealed = true;
        if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
        clip.style.transition = "opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1), transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)";
        clip.style.opacity = "1";
        clip.style.transform = "translate3d(0, 0, 0)";
      }

      context.clearRect(0, 0, currentGeometry.width, currentGeometry.height);
      particlesRef.current = particlesRef.current.filter((p) => now - p.born < p.life);
      particlesRef.current.forEach((p) => drawSquareParticle(context, p, sweepSettings, now));

      if (!sweepComplete || particlesRef.current.length > 0) {
        animationFrameRef.current = requestAnimationFrame(frame);
      } else {
        animationFrameRef.current = null;
        canvas.style.display = "none";
        isAnimatingRef.current = false;
        clip.style.opacity = "1";
      }
    };

    animationFrameRef.current = requestAnimationFrame(frame);
  }, [addParticles, updateCanvasGeometry]);

  const handleMouseEnter = useCallback(() => {
    triggerSweepAnimation();
  }, [triggerSweepAnimation]);

  const handleMouseLeave = useCallback(() => {
    if (!animationFrameRef.current && clipRef.current) {
      clipRef.current.style.opacity = "1";
      isAnimatingRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (!animateOnMount) return;
    const initialTimer = setTimeout(() => {
      triggerSweepAnimation();
    }, 350);

    return () => clearTimeout(initialTimer);
  }, [animateOnMount, triggerSweepAnimation]);

  const handleClick = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    if (onClick) onClick(e);
    if (href?.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        if (window.lenis) {
          window.lenis.start?.();
          window.lenis.scrollTo(el, { offset: 0, duration: 1.05 });
        } else {
          const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
          el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        }
      }
    }
  };

  useEffect(() => {
    updateCanvasGeometry();
    const handleResize = () => {
      if (!isAnimatingRef.current) updateCanvasGeometry();
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      animationTokenRef.current++;
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, [updateCanvasGeometry]);

  const isInternalHash = href?.startsWith("#");
  const isDownload = Boolean(download) || Boolean(href?.endsWith(".pdf"));
  const finalTarget = target !== undefined ? target : isInternalHash || isDownload ? undefined : "_blank";
  const finalRel = rel !== undefined ? rel : finalTarget ? "noopener noreferrer" : undefined;
  const finalDownload = isInternalHash ? undefined : download || (href?.endsWith(".pdf") ? "Prabha_Parmar_Resume.pdf" : undefined);

  const defaultButtonClass =
    "group relative z-10 inline-flex items-center gap-2 rounded-full border border-[#873EF9]/50 bg-[#160B2D]/80 px-4 py-2 text-[11px] font-mono uppercase tracking-widest text-white hover:border-[#A855F7] hover:bg-[#873EF9]/30 transition-colors duration-200 cursor-pointer";

  return (
    <div
      ref={rootRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ overflow: "visible", ...style }}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute z-30" style={{ display: "none" }} />

      <div
        ref={clipRef}
        className="relative overflow-hidden transition-opacity w-full flex items-center justify-center"
        style={{
          background: "transparent",
          willChange: "transform, opacity",
          opacity: 1,
        }}
      >
        {href ? (
          <a
            ref={buttonRef}
            href={href}
            download={finalDownload}
            target={finalTarget}
            rel={finalRel}
            onClick={handleClick}
            aria-disabled={disabled || undefined}
            tabIndex={disabled ? -1 : undefined}
            aria-label={ariaLabel || (typeof text === "string" ? text : undefined)}
            className={buttonClassName || defaultButtonClass}
            style={{
              willChange: "transform",
              ...buttonStyle,
            }}
          >
            {children ? (
              children
            ) : (
              <>
                <Download className="h-3.5 w-3.5 stroke-[2.3] text-[#A855F7]" />
                <span>{text}</span>
              </>
            )}
          </a>
        ) : (
          <button
            ref={buttonRef}
            type={type}
            disabled={disabled}
            onClick={onClick}
            aria-label={ariaLabel || (typeof text === "string" ? text : undefined)}
            className={buttonClassName || defaultButtonClass}
            style={{
              willChange: "transform",
              ...buttonStyle,
            }}
          >
            {children}
          </button>
        )}
      </div>
    </div>
  );
}

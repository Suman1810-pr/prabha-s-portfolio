"use client";

import React, { useRef } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import SplashCursor from "@/components/SplashCursor";
import CustomCursor from "@/components/CustomCursor";
import StickySection from "@/components/StickySection";
import SmoothScroll from "@/components/SmoothScroll";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";

export default function Page() {
  const containerRef = useRef(null);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enableDesktopCursor = finePointer && !reducedMotion;

  return (
    <SmoothScroll>
      <Preloader />
      <main
        ref={containerRef}
        className="relative min-h-screen w-full bg-[#09080D] text-white selection:bg-[#873EF9] selection:text-white font-sans overflow-x-clip"
      >
        {enableDesktopCursor && (
          <>
            <SplashCursor
              quality="medium"
              rainbow={false}
              colors={["#873EF9", "#A855F7", "#160B2D", "#09080D"]}
              colorSpeed={0.8}
              size={1}
              force={0.8}
              swirl={2.2}
              trail={0.75}
              clickSplash
            />
            <CustomCursor />
          </>
        )}
        <Header />

        {/* 1. Hero — DARK (#09080D / #160B2D) */}
        <StickySection zIndex={10} className="bg-[#09080D]">
          <Hero />
        </StickySection>

        {/* 2. About + Integrated Impact Stats — LIGHT (#F6F3FA) */}
        <StickySection zIndex={20}>
          <About />
        </StickySection>

        {/* 3. Skills — DARK (#09080D / #160B2D) */}
        <StickySection zIndex={30}>
          <Skills />
        </StickySection>

        {/* 4. Experience — LIGHT (#FFFFFF) */}
        <StickySection zIndex={40}>
          <Experience />
        </StickySection>

        {/* 5. Projects — DARK (#09080D / #160B2D) */}
        <StickySection zIndex={50}>
          <Projects />
        </StickySection>

        {/* 6. Services — LIGHT (#F6F3FA) */}
        <StickySection zIndex={60}>
          <Services />
        </StickySection>

        {/* 7 & 8. Contact (DARK) gliding over Services, followed by Footer (LIGHT) */}
        <div className="relative z-[70] w-full bg-[#09080D]">
          <Contact />
          <Footer />
        </div>
      </main>
    </SmoothScroll>
  );
}

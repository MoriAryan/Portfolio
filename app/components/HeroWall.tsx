"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

interface HeroWallProps {
  profile: {
    name?: string;
    role?: string;
    heroText?: string;
    currentFocus?: string;
    bio?: string;
    email?: string;
  };
  stats?: {
    projectCount?: number;
  };
}

export default function HeroWall({ profile, stats }: HeroWallProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Subtle background Circle-A seal scroll choreography
  const logoScale = useTransform(smoothProgress, [0, 0.7, 1], [1, 0.9, 0.82]);
  const logoOpacity = useTransform(smoothProgress, [0, 0.6, 1], [0.18, 0.06, 0]);
  const logoY = useTransform(smoothProgress, [0, 1], [0, -45]);

  // Foreground fade on scroll down
  const contentOpacity = useTransform(smoothProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(smoothProgress, [0, 0.6], [0, -24]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <header
      id="intro"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[92svh] flex items-center justify-center px-6 sm:px-10 md:px-12 overflow-hidden pt-20 pb-24 selection:bg-[#e11d2a]/30"
    >
      {/* 1. Dark Textured Grid Wall */}
      <div className="absolute inset-0 bg-[#08080a] grid-bg opacity-60" />

      {/* 2. Subtle pointer illumination on wall */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(750px circle at ${mousePos.x}% ${mousePos.y}%, rgba(225, 29, 42, 0.06), transparent 75%)`,
        }}
      />

      {/* 3. Atmospheric vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_35%,#08080a_86%)]" />

      {/* 4. Subtle bottom horizon line */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-800/70 to-transparent pointer-events-none" />

      {/* 5. THE WALL SEAL — Balanced off-center background anchor */}
      <motion.div
        style={{
          scale: logoScale,
          opacity: logoOpacity,
          y: logoY,
        }}
        className="absolute top-1/2 left-1/2 lg:left-[62%] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 select-none flex items-center justify-center"
      >
        <div className="relative w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] md:w-[560px] md:h-[560px]">
          <Image
            src="/logo.png"
            alt="Mori Aryan Wall Seal"
            fill
            priority
            sizes="(max-width: 768px) 340px, (max-width: 1200px) 480px, 560px"
            className="object-contain filter grayscale-[15%] contrast-125"
          />
        </div>
      </motion.div>

      {/* 6. ASYMMETRIC HERO STAGE — Balanced Vertically Centered 12-Col Grid */}
      <motion.div
        style={{
          opacity: contentOpacity,
          y: contentY,
        }}
        className="relative z-10 max-w-5xl w-full mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
      >
        {/* LEFT COLUMN (7 cols): Identity, Bio, Direct CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 mb-4"
          >
            SVNIT Surat · Computer Science
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-3 leading-[1.04]"
          >
            {profile.name || "Mori Aryan"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-lg sm:text-xl md:text-2xl font-medium text-slate-200 tracking-tight mb-5"
          >
            {profile.role || profile.heroText || "Full Stack Developer & ML Researcher"}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="text-sm sm:text-base text-slate-400 font-normal max-w-lg leading-relaxed mb-8"
          >
            {profile.bio ||
              "Undergraduate at SVNIT Surat. Engineering full-stack architectures and training transformer-based hyperspectral image super-resolution models with ISRO."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#e11d2a] hover:bg-[#ff2a3b] text-white font-medium text-sm transition-all shadow-[0_0_24px_rgba(225,29,42,0.35)] hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore Projects</span>
              <ArrowRight size={15} />
            </a>

            <a
              href="#contact"
              className="px-5 py-3 rounded-xl bg-[#111116] border border-slate-800 hover:border-slate-600 text-slate-300 font-medium text-sm transition-all hover:text-white hover:-translate-y-0.5 active:translate-y-0"
            >
              Get in Touch
            </a>
          </motion.div>

          {profile.currentFocus && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-6 text-xs font-mono text-slate-400 border-l-2 border-[#e11d2a]/70 pl-3"
            >
              Focus — {profile.currentFocus}
            </motion.p>
          )}
        </div>

        {/* RIGHT COLUMN (5 cols): Editorial Profile Ledger balancing the Hero horizontally */}
        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="lg:col-span-5 lg:justify-self-end w-full max-w-xs border-l border-slate-800/90 pl-5 py-1.5 space-y-4"
        >
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-500">
              Education
            </div>
            <div className="text-sm text-slate-200 font-medium mt-0.5">
              B.Tech CSE · SVNIT Surat
            </div>
          </div>

          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-500">
              Research Lab
            </div>
            <div className="text-sm text-slate-200 font-medium mt-0.5">
              ISRO-Sponsored Hyperspectral SR
            </div>
          </div>

          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-500">
              Core Stack
            </div>
            <div className="text-sm text-slate-300 font-mono mt-0.5">
              Next.js · PyTorch · TypeScript
            </div>
          </div>

          {stats?.projectCount ? (
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-500">
                Engineering Output
              </div>
              <div className="text-sm text-slate-300 font-mono mt-0.5">
                {stats.projectCount} Shipped Systems
              </div>
            </div>
          ) : null}
        </motion.div>
      </motion.div>
    </header>
  );
}

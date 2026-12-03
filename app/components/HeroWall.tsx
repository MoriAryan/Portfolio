"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import CompanionTraveller from "./CompanionTraveller";

interface HeroWallProps {
  profile: {
    name?: string;
    role?: string;
    heroText?: string;
    currentFocus?: string;
    bio?: string;
    email?: string;
  };
  showCompanion?: boolean;
}

export default function HeroWall({ profile, showCompanion = true }: HeroWallProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // Scroll tracking: gracefully fades and recedes background seal and hero content
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Background logo scroll motion
  const logoScale = useTransform(smoothProgress, [0, 0.7, 1], [1, 0.9, 0.8]);
  const logoOpacity = useTransform(smoothProgress, [0, 0.6, 1], [0.14, 0.05, 0]);
  const logoY = useTransform(smoothProgress, [0, 1], [0, -50]);

  // Foreground content scroll fade
  const contentOpacity = useTransform(smoothProgress, [0, 0.55], [1, 0]);
  const contentY = useTransform(smoothProgress, [0, 0.55], [0, -25]);

  // Subtle pointer illumination on the wall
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
      className="relative min-h-[92svh] flex items-center justify-center px-6 sm:px-10 md:px-12 overflow-hidden pt-24 pb-16 selection:bg-[#e11d2a]/30"
    >
      {/* 1. Dark Textured Wall Background */}
      <div className="absolute inset-0 bg-[#08080a] grid-bg opacity-60" />

      {/* 2. Soft, subtle pointer illumination on the wall */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(750px circle at ${mousePos.x}% ${mousePos.y}%, rgba(225, 29, 42, 0.06), transparent 75%)`,
        }}
      />

      {/* 3. Deep Atmospheric Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_35%,#08080a_85%)]" />

      {/* 4. THE CBI OFFICE WALL SEAL — Atmospheric, subtle background watermark */}
      <motion.div
        style={{
          scale: logoScale,
          opacity: logoOpacity,
          y: logoY,
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 select-none flex items-center justify-center"
      >
        <div className="relative w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] md:w-[580px] md:h-[580px]">
          <Image
            src="/logo.png"
            alt="Mori Aryan Background Seal"
            fill
            priority
            sizes="(max-width: 768px) 340px, (max-width: 1200px) 480px, 580px"
            className="object-contain filter grayscale-[15%] contrast-125"
          />
        </div>
      </motion.div>

      {/* 5. HERO STAGE — Balanced 2-Column Handcrafted Layout */}
      <motion.div
        style={{
          opacity: contentOpacity,
          y: contentY,
        }}
        className={`relative z-10 w-full mx-auto ${
          showCompanion
            ? "max-w-6xl grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            : "max-w-3xl flex flex-col items-center text-center"
        }`}
      >
        {/* LEFT COLUMN: Clean, Authoritative, Readable Typography */}
        <div
          className={
            showCompanion
              ? "lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
              : "flex flex-col items-center text-center"
          }
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#12121a]/80 border border-slate-800 text-xs text-slate-300 font-mono mb-5 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#e11d2a] animate-pulse" />
            <span>SVNIT SURAT • RESEARCH & SYSTEMS</span>
          </motion.div>

          {/* Refined, Readable Name — Human Scale, NOT Giant Awkward Billboard */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-3 leading-[1.08]"
          >
            {profile.name || "Mori Aryan"}
          </motion.h1>

          {/* Clear Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg sm:text-xl md:text-2xl font-medium text-slate-200 tracking-tight mb-4"
          >
            {profile.role || profile.heroText || "Software Systems Engineer & ML Researcher"}
          </motion.p>

          {/* Human, Punchy Narrative (Uncluttered, No Corporate Resume Fluff) */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="text-sm sm:text-base text-slate-400 font-normal max-w-xl leading-relaxed mb-7"
          >
            {profile.bio ||
              "Undergraduate at SVNIT Surat. Engineering full-stack architectures and training transformer-based hyperspectral image super-resolution models with ISRO."}
          </motion.p>

          {/* Focused, Purposeful Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className={`flex flex-wrap items-center justify-center ${
              showCompanion ? "lg:justify-start" : ""
            } gap-3.5 mb-6`}
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#e11d2a] hover:bg-[#ff2a3b] text-white font-medium text-sm transition-all shadow-[0_0_24px_rgba(225,29,42,0.4)] hover:-translate-y-0.5 active:translate-y-0"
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

          {/* Real-time Focus Indicator (editable from Admin) */}
          {profile.currentFocus && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="flex items-center gap-2 text-xs font-mono text-slate-400"
            >
              <Sparkles size={13} className="text-[#e11d2a]" />
              <span>Currently: {profile.currentFocus}</span>
            </motion.div>
          )}
        </div>

        {/* RIGHT COLUMN: The Companion Clone Battlestation (5 cols) */}
        {showCompanion && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <CompanionTraveller mode="hero" />
          </motion.div>
        )}
      </motion.div>
    </header>
  );
}

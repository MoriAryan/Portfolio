"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion, AnimatePresence } from "framer-motion";

interface CompanionTravellerProps {
  mode?: "hero" | "rail";
  activeSection?: string;
}

const QUOTES = [
  "Benchmarking PyTorch transformer on ISRO data...",
  "Drinking iced coffee & optimizing React renders.",
  "Scroll down — let's explore the projects together!",
  "Zero AI templates here. Handcrafted engineering.",
  "Check out The Vault at the bottom — instant photo flicking!",
];

export default function CompanionTraveller({
  mode = "hero",
  activeSection = "hero",
}: CompanionTravellerProps) {
  const isReduced = useReducedMotion();
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);
  const [showSpeech, setShowSpeech] = useState(true);

  // Periodic natural blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  const handleInteract = () => {
    setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
    setShowSpeech(true);
  };

  /* ------------------------------------------------------------- */
  /* 1. HERO DESK / WORKSTATION AVATAR                             */
  /* ------------------------------------------------------------- */
  if (mode === "hero") {
    return (
      <div className="relative flex flex-col items-center select-none group">
        {/* Interactive Speech / Thought Balloon */}
        <AnimatePresence mode="wait">
          {showSpeech && (
            <motion.div
              key={quoteIndex}
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={handleInteract}
              className="mb-3 max-w-[260px] px-3.5 py-2 rounded-xl bg-[#12121a]/90 border border-slate-700/80 shadow-[0_4px_20px_rgba(0,0,0,0.5)] backdrop-blur-md cursor-pointer hover:border-[#e11d2a]/60 transition-colors"
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e11d2a] animate-pulse" />
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
                  Aryan&apos;s Clone • Click to interact
                </span>
              </div>
              <p className="text-xs text-slate-200 font-sans leading-tight">
                &ldquo;{QUOTES[quoteIndex]}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Character Card / Terminal Stage */}
        <div
          onClick={handleInteract}
          className="relative w-72 sm:w-80 p-5 rounded-2xl bg-gradient-to-b from-[#14141c]/90 via-[#0e0e14]/90 to-[#08080c]/90 border border-slate-800/90 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-md cursor-pointer hover:border-[#e11d2a]/50 transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(225,29,42,0.15)]"
        >
          {/* Subtle Corner Accents */}
          <div className="absolute top-2 left-2 text-[9px] font-mono text-slate-500 tracking-wider">
            DEV_ID // 01
          </div>
          <div className="absolute top-2 right-2 flex items-center gap-1.5">
            <span className="text-[9px] font-mono text-slate-500">LIVE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          </div>

          {/* Handcrafted Vector Character Illustration */}
          <div className="relative w-full h-56 flex items-center justify-center pt-2">
            {/* Ambient terminal screen glow on face */}
            <div className="absolute w-36 h-28 bg-[#e11d2a]/15 rounded-full blur-2xl top-16" />

            <motion.svg
              viewBox="0 0 240 220"
              className="w-full h-full max-h-56 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]"
              animate={isReduced ? {} : { y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
            >
              <defs>
                {/* Gradient for dark tactical hoodie */}
                <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22222c" />
                  <stop offset="50%" stopColor="#14141c" />
                  <stop offset="100%" stopColor="#0b0b10" />
                </linearGradient>

                {/* Laptop glow */}
                <linearGradient id="laptopScreen" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#e11d2a" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#ff4d5a" stopOpacity="0.1" />
                </linearGradient>

                {/* Skin tone */}
                <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f3c6a5" />
                  <stop offset="100%" stopColor="#dfa785" />
                </linearGradient>
              </defs>

              {/* 1. Behind Head: Techwear Hood Interior */}
              <ellipse cx="120" cy="78" rx="46" ry="52" fill="#0d0d12" stroke="#2a2a38" strokeWidth="2" />

              {/* 2. Head / Face */}
              <ellipse cx="120" cy="80" rx="34" ry="40" fill="url(#skinGrad)" />

              {/* 3. Dark Messy Hair */}
              <path
                d="M 86 70 C 86 42, 105 32, 120 32 C 138 32, 154 44, 154 70 C 148 62, 140 60, 134 66 C 128 58, 120 58, 114 66 C 108 58, 98 60, 92 68 Z"
                fill="#121216"
              />
              <path d="M 88 56 C 96 46, 110 44, 118 46" stroke="#252530" strokeWidth="2" fill="none" />
              <path d="M 124 45 C 136 44, 146 50, 150 60" stroke="#252530" strokeWidth="2" fill="none" />

              {/* 4. Glasses (Sleek Modern Frames) */}
              {/* Left Lens */}
              <rect
                x="94"
                y="74"
                width="20"
                height="15"
                rx="4"
                fill="rgba(15, 23, 42, 0.4)"
                stroke="#e2e8f0"
                strokeWidth="2"
              />
              {/* Right Lens */}
              <rect
                x="126"
                y="74"
                width="20"
                height="15"
                rx="4"
                fill="rgba(15, 23, 42, 0.4)"
                stroke="#e2e8f0"
                strokeWidth="2"
              />
              {/* Glasses Bridge */}
              <path d="M 114 80 L 126 80" stroke="#e2e8f0" strokeWidth="2" />

              {/* 5. Eyes (With Blinking Animation) */}
              <motion.g animate={{ scaleY: isBlinking ? 0.1 : 1 }} style={{ originY: "82px" }}>
                <circle cx="104" cy="82" r="3" fill="#0f172a" />
                <circle cx="136" cy="82" r="3" fill="#0f172a" />
                {/* Glint in eyes */}
                <circle cx="105" cy="81" r="1" fill="#ffffff" />
                <circle cx="137" cy="81" r="1" fill="#ffffff" />
              </motion.g>

              {/* 6. Subtle Smile */}
              <path d="M 115 98 Q 120 102 125 98" stroke="#8c5a45" strokeWidth="2" strokeLinecap="round" fill="none" />

              {/* 7. Neck & Collar */}
              <path d="M 110 115 L 110 128 L 130 128 L 130 115 Z" fill="#cf9472" />

              {/* 8. Over-Ear Tech Headphones resting on shoulders */}
              <path
                d="M 80 84 C 76 100, 80 120, 92 126"
                stroke="#383848"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 160 84 C 164 100, 160 120, 148 126"
                stroke="#383848"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              <rect x="74" y="90" width="10" height="22" rx="4" fill="#e11d2a" />
              <rect x="156" y="90" width="10" height="22" rx="4" fill="#e11d2a" />

              {/* 9. Shoulders & Tactical Hoodie */}
              <path
                d="M 60 190 L 72 135 C 76 126, 92 124, 120 124 C 148 124, 164 126, 168 135 L 180 190 Z"
                fill="url(#hoodieGrad)"
                stroke="#2a2a38"
                strokeWidth="2"
              />

              {/* Hoodie strings */}
              <path d="M 112 130 L 112 152" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
              <path d="M 128 130 L 128 152" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

              {/* Distressed Circle-A Emblem Patch on Chest */}
              <g transform="translate(112, 142) scale(0.48)">
                <circle cx="16" cy="16" r="13" stroke="#e11d2a" strokeWidth="3" fill="none" />
                <path d="M 8 26 L 16 6 L 24 26" stroke="#e11d2a" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M 4 20 L 28 20" stroke="#e11d2a" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* 10. The Battle Desk / Workstation */}
              <rect x="25" y="185" width="190" height="25" rx="5" fill="#111116" stroke="#252535" strokeWidth="2" />

              {/* 11. Laptop (Angled Screen with Glowing Code) */}
              {/* Laptop Base */}
              <polygon points="80,188 160,188 170,195 70,195" fill="#252530" stroke="#3b3b4d" strokeWidth="1.5" />
              {/* Laptop Screen Lid */}
              <polygon points="85,148 155,148 160,188 80,188" fill="#14141e" stroke="#e11d2a" strokeWidth="1.5" />
              {/* Laptop Screen Display with red backlight */}
              <polygon points="88,151 152,151 157,185 83,185" fill="url(#laptopScreen)" />

              {/* Miniature Code Lines flickering */}
              <motion.g
                animate={{ opacity: [0.6, 1, 0.7, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
              >
                <line x1="92" y1="157" x2="118" y2="157" stroke="#e11d2a" strokeWidth="2" strokeLinecap="round" />
                <line x1="92" y1="163" x2="135" y2="163" stroke="#f87171" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="98" y1="169" x2="128" y2="169" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="98" y1="175" x2="145" y2="175" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="92" y1="181" x2="110" y2="181" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" />
              </motion.g>

              {/* Hands on Keyboard */}
              <motion.g
                animate={{ y: [0, -1, 0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.7, ease: "linear" }}
              >
                <circle cx="86" cy="189" r="6" fill="#cf9472" />
                <circle cx="154" cy="189" r="6" fill="#cf9472" />
              </motion.g>

              {/* Hot Coffee Mug on Desk */}
              <rect x="180" y="174" width="12" height="15" rx="3" fill="#1e1e28" stroke="#3a3a4d" strokeWidth="1" />
              <path d="M 192 178 Q 196 182 192 186" stroke="#3a3a4d" strokeWidth="1.5" fill="none" />
              {/* Coffee steam */}
              <motion.path
                d="M 185 171 Q 183 165 186 161"
                stroke="#64748b"
                strokeWidth="1"
                strokeLinecap="round"
                fill="none"
                animate={{ opacity: [0.2, 0.7, 0], y: [0, -4] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </motion.svg>
          </div>

          {/* Bottom Companion Footer */}
          <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>MORI ARYAN • CLONE</span>
            <span className="text-[#e11d2a] flex items-center gap-1 font-semibold">
              READY TO SCROLL ↓
            </span>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------- */
  /* 2. DYNAMIC SCROLL RAIL TRAVELLER (Walks down with visitor)     */
  /* ------------------------------------------------------------- */
  return <ScrollRailTraveller activeSection={activeSection} isReduced={!!isReduced} />;
}

/* ------------------------------------------------------------- */
/*  Scroll Rail Traveller Sub-Component                          */
/* ------------------------------------------------------------- */
function ScrollRailTraveller({
  activeSection,
  isReduced,
}: {
  activeSection: string;
  isReduced: boolean;
}) {
  const { scrollYProgress } = useScroll();

  const smoothY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });

  // Track position from 10vh to 88vh
  const travellerY = useTransform(smoothY, [0, 0.05, 0.95, 1], ["8vh", "12vh", "84vh", "88vh"]);
  const travellerOpacity = useTransform(smoothY, [0, 0.04, 0.96, 1], [0, 1, 1, 0.3]);

  // Section context hints
  const getSectionNarrative = (section: string) => {
    switch (section) {
      case "education":
        return "At SVNIT Surat";
      case "experience":
        return "ISRO Research Lab";
      case "projects":
        return "Inspecting Systems";
      case "skills":
        return "Tech Stack Map";
      case "achievements":
        return "Hackathon Pods";
      case "positions":
        return "ACM & MindBend";
      case "vault":
        return "Flicking Instant Cards";
      case "contact":
        return "Terminal Beacon";
      default:
        return "Travelling...";
    }
  };

  if (isReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="hidden xl:block fixed left-4 sm:left-6 top-0 bottom-0 pointer-events-none z-30 select-none"
    >
      {/* Delicate Expedition Rail */}
      <div className="absolute top-16 bottom-16 left-3 w-px bg-gradient-to-b from-transparent via-slate-800/60 to-transparent" />

      {/* Travelling Companion Node */}
      <motion.div
        style={{
          y: travellerY,
          opacity: travellerOpacity,
        }}
        className="relative flex items-center gap-3 pl-0.5"
      >
        {/* Animated Mini Companion Avatar */}
        <div className="relative w-7 h-7 rounded-full bg-[#111118] border border-[#e11d2a] shadow-[0_0_14px_rgba(225,29,42,0.45)] flex items-center justify-center overflow-hidden">
          {/* Distressed Circle-A mini watermark */}
          <div className="w-4 h-4 text-[#e11d2a] flex items-center justify-center font-black text-[9px] font-mono">
            A
          </div>
          {/* Subtle live radar ping */}
          <span className="absolute inset-0 rounded-full border border-[#ff2a3b]/40 animate-ping" />
        </div>

        {/* Section Context Tooltip */}
        <div className="px-2.5 py-1 rounded-md bg-[#0e0e14]/90 border border-slate-800 text-[10px] font-mono text-slate-300 shadow-md backdrop-blur-sm whitespace-nowrap">
          <span className="text-[#e11d2a] mr-1.5 font-bold">●</span>
          {getSectionNarrative(activeSection)}
        </div>
      </motion.div>
    </div>
  );
}

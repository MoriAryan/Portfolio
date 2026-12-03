"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

/**
 * Ambient Digital Twin perched flush in the bottom-right corner of the site.
 * Completely independent of cursor movement: stays grounded on the bottom baseline
 * with an unhurried weight-shift idle cycle and dark-room color/floor blending
 * so it feels native to the Obsidian & Crimson environment rather than pasted on top.
 */
export default function CompanionTraveller({ dimmed = false }: { dimmed?: boolean }) {
  const isReduced = useReducedMotion();
  const [belowHero, setBelowHero] = useState(false);
  const [inVault, setInVault] = useState(false);

  useEffect(() => {
    const onScroll = () => setBelowHero(window.scrollY > 340);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Step quietly out of the way when visitor is browsing Project Vault
  useEffect(() => {
    const vaultEl = document.getElementById("vault");
    if (!vaultEl) return;

    const obs = new IntersectionObserver(
      ([entry]) => setInVault(entry.isIntersecting),
      { threshold: 0.35 }
    );
    obs.observe(vaultEl);
    return () => obs.disconnect();
  }, []);

  const stepAside = dimmed || inVault;

  return (
    <motion.div
      aria-hidden="true"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      initial={{ opacity: 0, y: 24 }}
      animate={{
        opacity: stepAside ? 0.16 : belowHero ? 0.62 : 0.95,
        y: belowHero ? 16 : 0,
        x: stepAside ? 20 : 0,
      }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="twin-protected fixed bottom-0 right-3 xl:right-7 z-30 hidden lg:flex flex-col items-center justify-end pointer-events-none select-none"
    >
      {/* Ambient dark-room crimson backlight matching the wall & hoodie rim-light */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-44 h-56 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(225, 29, 42, 0.14) 0%, rgba(16, 16, 22, 0.45) 52%, transparent 75%)",
          filter: "blur(24px)",
        }}
      />

      {/* Character anchored at bottom center so feet stay planted during idle weight shift */}
      <motion.div
        style={{ transformOrigin: "bottom center" }}
        animate={
          isReduced
            ? undefined
            : {
                rotate: [0, -0.65, 0.45, 0],
                y: [0, -1.5, 0],
              }
        }
        transition={{
          repeat: Infinity,
          duration: 8.5,
          ease: "easeInOut",
        }}
        className="relative z-10 w-44 xl:w-52 pointer-events-none"
      >
        <div
          className="relative w-full pointer-events-none"
          style={{
            maskImage:
              "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.72) 8%, rgba(0,0,0,1) 20%)",
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.72) 8%, rgba(0,0,0,1) 20%)",
          }}
        >
          <Image
            src="/twin/master-crisp.png"
            alt=""
            width={540}
            height={723}
            unoptimized
            priority
            draggable={false}
            className="w-full h-auto object-contain select-none pointer-events-none brightness-[0.84] contrast-[1.08] saturate-[0.9] drop-shadow-[0_12px_28px_rgba(0,0,0,0.9)]"
          />
        </div>

        {/* Lower environmental dark wash so bright white soles sink into the #08080a room */}
        <div
          className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, #08080a 0%, rgba(8, 8, 10, 0.72) 45%, transparent 100%)",
          }}
        />

        {/* Invisible shield blocking context menu / image drag */}
        <div className="absolute inset-0 z-20 pointer-events-none" />
      </motion.div>
    </motion.div>
  );
}

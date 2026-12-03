"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  FileText,
  ExternalLink,
} from "lucide-react";

/* Custom stroke-matched brand icons so LeetCode & Codeforces are visually distinct */
function LeetCodeIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3 5.5 9.5a5.5 5.5 0 0 0 0 7.8l1.7 1.7a5.5 5.5 0 0 0 7.8 0L17.5 16.5" />
      <path d="M9.5 13.5h9.5" />
      <path d="M14.5 5.5 17 8" />
    </svg>
  );
}

function CodeforcesIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="10" width="4" height="10" rx="1" />
      <rect x="10" y="4" width="4" height="16" rx="1" />
      <rect x="16.5" y="13" width="4" height="7" rx="1" />
    </svg>
  );
}

interface DockItem {
  id: string;
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
  url: string;
  isExternal: boolean;
}

interface QuickAccessDockProps {
  socials?: Array<{
    platform: string;
    url: string;
    displayText?: string;
    visible?: boolean;
  }>;
}

export default function QuickAccessDock({ socials = [] }: QuickAccessDockProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const findSocial = (name: string) =>
    socials.find((s) => s.platform?.toLowerCase() === name && s.visible !== false);

  const github = findSocial("github");
  const linkedin = findSocial("linkedin");
  const leetcode = findSocial("leetcode");
  const codeforces = findSocial("codeforces");

  const platformItems: DockItem[] = [
    {
      id: "github",
      label: "GitHub",
      sublabel: github?.displayText || "Repositories",
      icon: <Github size={19} />,
      url: github?.url || "https://github.com/MoriAryan",
      isExternal: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      sublabel: linkedin?.displayText || "Connect",
      icon: <Linkedin size={19} />,
      url: linkedin?.url || "https://linkedin.com/in/moriaryan",
      isExternal: true,
    },
    {
      id: "leetcode",
      label: "LeetCode",
      sublabel: leetcode?.displayText || "400+ solved",
      icon: <LeetCodeIcon />,
      url: leetcode?.url || "https://leetcode.com/moriaryan",
      isExternal: true,
    },
    ...(codeforces?.url
      ? [
          {
            id: "codeforces",
            label: "Codeforces",
            sublabel: codeforces.displayText || "Competitive Coding",
            icon: <CodeforcesIcon />,
            url: codeforces.url,
            isExternal: true,
          },
        ]
      : []),
  ];

  const resumeItem: DockItem = {
    id: "resume",
    label: "Resume",
    sublabel: "PDF",
    icon: <FileText size={19} />,
    url: "/resume",
    isExternal: false,
  };

  const renderDockButton = (item: DockItem) => {
    const isHovered = hoveredId === item.id;

    return (
      <div key={item.id} className="relative flex flex-col items-center">
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: -10, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              className="absolute bottom-full mb-1 pointer-events-none whitespace-nowrap z-50 flex flex-col items-center"
            >
              <div className="px-3 py-1.5 rounded-lg bg-[#14141c] border border-[#e11d2a]/40 shadow-[0_4px_20px_rgba(0,0,0,0.8),0_0_12px_rgba(225,29,42,0.25)] text-center">
                <p className="text-xs font-bold text-white tracking-wide font-mono flex items-center gap-1">
                  {item.label}
                  {item.isExternal && <ExternalLink size={10} className="text-[#ff4d5a]" />}
                </p>
                {item.sublabel && (
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                    {item.sublabel}
                  </p>
                )}
              </div>
              <div className="w-2 h-2 rotate-45 bg-[#14141c] border-r border-b border-[#e11d2a]/40 -mt-1" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.a
          href={item.url}
          target={item.isExternal ? "_blank" : undefined}
          rel={item.isExternal ? "noopener noreferrer" : undefined}
          onMouseEnter={() => setHoveredId(item.id)}
          onMouseLeave={() => setHoveredId(null)}
          whileHover={{ scale: 1.18, y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          className={`relative p-2.5 rounded-xl transition-colors flex items-center justify-center cursor-pointer ${
            isHovered
              ? "bg-[#e11d2a]/20 text-white border border-[#e11d2a]/60 shadow-[0_0_14px_rgba(225,29,42,0.4)]"
              : "text-slate-400 hover:text-white bg-transparent border border-transparent"
          }`}
          aria-label={item.label}
        >
          {item.icon}
        </motion.a>
      </div>
    );
  };

  return (
    <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center pointer-events-none px-4 select-none">
      <motion.div
        initial={{ y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 25, delay: 0.25 }}
        className="pointer-events-auto flex items-center gap-1 px-2 py-1.5 rounded-2xl bg-[#0e0e14]/90 backdrop-blur-xl border border-slate-800/90 shadow-[0_12px_40px_rgba(0,0,0,0.75)]"
      >
        {platformItems.map(renderDockButton)}
        <span className="w-px h-5 bg-slate-800 mx-1" aria-hidden="true" />
        {renderDockButton(resumeItem)}
      </motion.div>
    </div>
  );
}

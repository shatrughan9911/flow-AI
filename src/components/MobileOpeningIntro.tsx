"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

const STORAGE_KEY = "flowai_phone_intro_seen";

export function MobileOpeningIntro() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const isPhone = window.matchMedia("(max-width: 767px)").matches;
    if (!isPhone) return;

    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access restrictions
    }

    setVisible(true);

    // Complete entire sequence cleanly under 2 seconds (1.65s)
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1650);

    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="FLOW AI opening animation"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.32, ease: "easeOut" } }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#101713] px-6 text-white md:hidden"
        >
          {/* Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            aria-label="Skip intro"
            className="absolute top-5 right-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold text-white/90 backdrop-blur-md transition-transform active:scale-95"
          >
            <span>Skip</span>
            <X className="h-3.5 w-3.5" />
          </button>

          {/* Subtle emerald ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(21,155,104,0.6) 0%, rgba(16,23,19,0) 70%)",
            }}
          />

          {/* Circuit lines drawing inward -> forming FLOW AI emblem */}
          <div className="relative flex flex-col items-center">
            <svg
              viewBox="0 0 240 160"
              className="h-40 w-60"
              fill="none"
              aria-hidden="true"
            >
              {/* Left & right incoming circuit traces */}
              <motion.path
                d="M12 40 H62 L82 62"
                stroke="#159B68"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              />
              <motion.path
                d="M12 120 H62 L82 98"
                stroke="#B9E8D1"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
              />
              <motion.path
                d="M228 40 H178 L158 62"
                stroke="#B9E8D1"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.06, ease: "easeOut" }}
              />
              <motion.path
                d="M228 120 H178 L158 98"
                stroke="#159B68"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
              />

              {/* Central FLOW AI Emblem forming */}
              <motion.g
                transform="translate(70, 30)"
                initial={{ opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <path
                  d="M50 13 L44.5 13 L43.5 20.8 A29.5 29.5 0 0 0 36 23.4 L29.8 18.2 L24 23 L28.4 30.2 A29.5 29.5 0 0 0 23 37.8 L15.2 35.8 L13.2 43.2 L20.8 46.4 A29.5 29.5 0 0 0 20.8 53.6 L13.2 56.8 L15.2 64.2 L23 62.2 A29.5 29.5 0 0 0 28.4 69.8 L24 77 L29.8 81.8 L36 76.6 A29.5 29.5 0 0 0 43.5 79.2 L44.5 87 L50 87 L50 71 A21 21 0 0 1 50 29 Z"
                  fill="#B9E8D1"
                />
                <path
                  d="M50 24.5 A25.5 25.5 0 0 0 50 75.5"
                  stroke="#159B68"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <rect x="37.5" y="37.5" width="25" height="25" rx="6" fill="#FFFFFF" />
                <circle cx="50" cy="50" r="6" fill="#101713" />
                <path
                  d="M62.5 42 H69 L77.5 33.5"
                  stroke="#B9E8D1"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx="80" cy="31" r="3.3" stroke="#B9E8D1" strokeWidth="2.4" fill="#101713" />
                <path d="M62.5 47.5 H83" stroke="#159B68" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="86.5" cy="47.5" r="3.3" stroke="#159B68" strokeWidth="2.4" fill="#101713" />
                <path
                  d="M62.5 53 H69.5 L75.5 59 H80.5"
                  stroke="#B9E8D1"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx="84" cy="59" r="3.3" stroke="#B9E8D1" strokeWidth="2.4" fill="#101713" />
                <path
                  d="M62.5 58 H67.5 L75 65.5"
                  stroke="#159B68"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx="77.5" cy="68" r="3.3" stroke="#159B68" strokeWidth="2.4" fill="#101713" />
              </motion.g>
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.65, ease: "easeOut" }}
              className="mt-1 text-center"
            >
              <p className="font-heading text-[22px] font-bold tracking-[-0.03em] text-white">
                FLOW <span className="text-[#159B68]">AI</span>
              </p>
              <p className="mt-1 text-[10.5px] font-semibold tracking-[0.16em] text-[#B9E8D1] uppercase">
                Build Less. Scale Smarter.
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

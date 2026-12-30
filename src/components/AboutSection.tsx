"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ABOUT_PRINCIPLES } from "@/data/flowData";
import { Reveal } from "./MotionPrimitives";
import { SectionWatermark } from "./SectionWatermark";

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      data-nav-theme="dark"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#101713] py-24 text-white sm:py-32"
    >
      {/* Subtle top-down & bottom-up transition lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#18231D]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-10%] h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(21,155,104,0.28) 0%, rgba(16,23,19,0) 70%)",
        }}
      />

      {/* Outlined Background Watermark */}
      <SectionWatermark word="AUTOMATE" variant="dark" align="top" direction="left" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Abstract Art — Flowing Emerald Line Waves on Dark Graphite */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#18231D]/90 p-6 shadow-[0_28px_64px_-28px_rgba(0,0,0,0.65)] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#B9E8D1] uppercase">
                  Operational Clarity
                </span>
                <span className="rounded-full border border-[#159B68]/40 bg-[#159B68]/15 px-3 py-0.5 text-[10.5px] font-semibold text-[#B9E8D1]">
                  FLOW AI Core
                </span>
              </div>

              {/* Flowing Emerald Wave SVG + CSS Art (one calm moving pulse) */}
              <div className="relative my-6 h-[240px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#101713]">
                <div
                  aria-hidden="true"
                  className="bg-architectural-grid-dark absolute inset-0 opacity-70"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(21,155,104,0.42) 0%, rgba(16,23,19,0) 70%)",
                  }}
                />

                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 240"
                  fill="none"
                  className="relative h-full w-full"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <defs>
                    <linearGradient id="aboutWaveGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#159B68" stopOpacity="0.15" />
                      <stop offset="50%" stopColor="#159B68" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#B9E8D1" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>

                  {/* Layered harmonic emerald wave ribbons */}
                  <path
                    d="M-20 155 C65 85, 145 195, 225 125 C305 55, 365 135, 440 82"
                    stroke="#24382D"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M-20 175 C75 105, 155 210, 235 140 C315 70, 375 150, 440 100"
                    stroke="#24382D"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M-20 112 C60 55, 140 165, 215 95 C295 25, 360 115, 440 62"
                    stroke="#1D3327"
                    strokeWidth="1.2"
                  />

                  {/* Primary luminous emerald wave */}
                  <path
                    id="aboutPrimaryWave"
                    d="M-20 135 C70 68, 148 180, 222 112 C298 44, 365 128, 440 72"
                    stroke="url(#aboutWaveGrad)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />

                  {/* Subtle static node anchors along the wave */}
                  <circle cx="96" cy="116" r="4" fill="#101713" stroke="#159B68" strokeWidth="1.8" />
                  <circle cx="222" cy="112" r="5" fill="#159B68" />
                  <circle cx="338" cy="92" r="4" fill="#101713" stroke="#B9E8D1" strokeWidth="1.8" />

                  {/* Single smooth energy pulse traveling along the wave when visible */}
                  {inView && !prefersReduced && (
                    <motion.circle r="4.5" fill="#B9E8D1">
                      <animateMotion
                        dur="4.2s"
                        repeatCount="indefinite"
                        path="M-20 135 C70 68, 148 180, 222 112 C298 44, 365 128, 440 72"
                      />
                    </motion.circle>
                  )}
                </svg>

                {/* Crisp minimalist corner markers */}
                <div className="pointer-events-none absolute right-4 bottom-3.5 left-4 flex items-center justify-between text-[11px] font-medium text-[#B9E8D1]/75">
                  <span>Manual Inputs</span>
                  <span className="h-px flex-1 mx-3 bg-white/10" />
                  <span className="text-[#B9E8D1]">Flow Execution</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4 text-[12.5px] text-[#B9E8D1]/80">
                <span>Build Less. Scale Smarter.</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Narrative & 3 Concise Principles */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#159B68]/40 bg-[#159B68]/15 px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#B9E8D1] uppercase">
                  About FLOW AI
                </span>
              </div>

              <h2
                id="about-heading"
                className="font-heading mt-5 text-[2.1rem] leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-[2.85rem]"
              >
                Technology Should Make Business{" "}
                <span className="text-[#159B68]">Simpler.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#E7ECE9]/75">
                FLOW AI replaces fragmented spreadsheets and manual follow-ups
                with calm, dependable automation and custom digital systems.
              </p>

              {/* 3 Concise Principles with hairline dividers */}
              <div className="mt-9 grid gap-4 sm:grid-cols-3">
                {ABOUT_PRINCIPLES.map((principle) => (
                  <div
                    key={principle.number}
                    className="rounded-2xl border border-white/10 bg-[#18231D]/75 p-5 transition-colors duration-200 hover:border-[#159B68]/50"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-[11px] font-semibold tracking-wider text-[#159B68]">
                        {principle.number}
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-[#159B68]" />
                    </div>
                    <h3 className="font-heading mt-3 text-[15px] font-bold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#E7ECE9]/65">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#process"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#159B68] px-6 py-3 font-heading text-[14px] font-semibold text-white transition-colors hover:bg-[#118257]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a
                  href="#services"
                  className="text-[14px] font-medium text-[#B9E8D1] underline decoration-[#159B68]/60 underline-offset-4 transition-colors hover:text-white"
                >
                  Explore 6 core solutions
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

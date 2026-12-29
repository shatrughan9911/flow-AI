"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cloud,
  FileText,
  Users,
  Workflow,
} from "lucide-react";
import { ABOUT_PRINCIPLES } from "@/data/flowData";
import { Reveal } from "./MotionPrimitives";

const HOLOGRAM_NODES = [
  { id: "cloud", label: "Cloud Sync", icon: Cloud, x: "18%", y: "22%" },
  { id: "analytics", label: "Live Insights", icon: BarChart3, x: "72%", y: "18%" },
  { id: "docs", label: "Smart Docs", icon: FileText, x: "26%", y: "64%" },
  { id: "team", label: "Team Portals", icon: Users, x: "76%", y: "62%" },
];

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const [activeHolo, setActiveHolo] = useState("cloud");

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#FFFFFF] py-20 sm:py-28"
    >
      {/* Subtle bottom-left soft mint wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(185,232,209,0.55) 0%, rgba(255,255,255,0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Atmospheric 3D Business Technology Hologram Scene */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#24392E] bg-gradient-to-br from-[#17221C] via-[#13261D] to-[#0D1913] p-6 text-white shadow-[0_28px_60px_-24px_rgba(23,34,28,0.45)] sm:p-8">
              {/* Soft emerald lighting */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#159B68]/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(185,232,209,0.5) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Interactive Holographic Connected Network Stage */}
              <div className="relative h-[260px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0F1B15]/80 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between text-[11px] text-[#B9E8D1]">
                  <span className="font-semibold tracking-[0.12em] uppercase">
                    Connected Enterprise Mesh
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#159B68]/20 px-2.5 py-0.5 text-[10.5px] font-medium text-[#B9E8D1]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
                    Orchestrated
                  </span>
                </div>

                {/* SVG Connecting Mesh Lines */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 200"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d="M80 56 L180 105 L265 48 M102 142 L180 105 L278 138"
                    stroke="#159B68"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  {!prefersReduced && (
                    <motion.path
                      d="M80 56 L180 105 L278 138"
                      stroke="#B9E8D1"
                      strokeWidth="1.8"
                      strokeDasharray="10 110"
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: 140 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                </svg>

                {/* Central Hub Orb */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B9E8D1]/50 bg-[#159B68]/25 shadow-[0_0_28px_rgba(21,155,104,0.45)] backdrop-blur-md">
                    <Workflow className="h-6 w-6 text-[#B9E8D1]" />
                  </div>
                </div>

                {/* Floating Hologram Nodes */}
                {HOLOGRAM_NODES.map((node, i) => {
                  const Icon = node.icon;
                  const isActive = activeHolo === node.id;
                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveHolo(node.id)}
                      onMouseEnter={() => setActiveHolo(node.id)}
                      animate={
                        prefersReduced
                          ? {}
                          : { y: i % 2 === 0 ? [-3, 3, -3] : [3, -3, 3] }
                      }
                      transition={{
                        duration: 4.5 + i * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      style={{ left: node.x, top: node.y }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-3 py-2 text-left transition-all ${
                        isActive
                          ? "border-[#B9E8D1] bg-[#159B68]/35 shadow-[0_0_20px_rgba(21,155,104,0.45)]"
                          : "border-white/15 bg-white/10 hover:border-[#B9E8D1]/60"
                      } backdrop-blur-md`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5 text-[#B9E8D1]" />
                        <span className="text-[11.5px] font-semibold whitespace-nowrap text-white">
                          {node.label}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="relative mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#B9E8D1] uppercase">
                    Making Business Simpler
                  </p>
                  <p className="mt-0.5 text-[13px] text-white/80">
                    Purpose-built architecture around your daily operations
                  </p>
                </div>
                <span className="rounded-full border border-[#B9E8D1]/35 bg-[#159B68]/20 px-3 py-1 text-[11px] font-semibold text-[#B9E8D1]">
                  FLOW AI
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Narrative Split */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B9E8D1] bg-[#B9E8D1]/25 px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#17221C] uppercase">
                  About FLOW AI
                </span>
              </div>

              <h2
                id="about-heading"
                className="font-heading mt-4 text-[2rem] leading-[1.13] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.65rem]"
              >
                Technology That Moves Business{" "}
                <span className="text-[#159B68]">Forward.</span>
              </h2>

              <div className="mt-5 grid gap-6 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <h3 className="font-heading text-[16px] font-bold text-[#17221C]">
                    Making Business Simpler Through Technology.
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-[#65736B]">
                    FLOW AI helps organisations simplify operations, automate
                    repetitive processes, and build intelligent digital systems
                    for sustainable growth—replacing manual bottlenecks with
                    calm, reliable execution.
                  </p>
                </div>
                <div className="sm:col-span-6">
                  <div className="space-y-3 border-l-2 border-[#B9E8D1] pl-5">
                    {ABOUT_PRINCIPLES.map((principle) => (
                      <div key={principle.number}>
                        <p className="flex items-center gap-2 font-heading text-[14.5px] font-semibold text-[#17221C]">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#159B68]" />
                          <span>{principle.title}</span>
                        </p>
                        <p className="mt-0.5 pl-6 text-[13px] leading-relaxed text-[#65736B]">
                          {principle.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-6">
                <a
                  href="#process"
                  className="group inline-flex items-center gap-2 font-heading text-[14.5px] font-semibold text-[#17221C] transition-colors hover:text-[#159B68]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 text-[#159B68] transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a
                  href="#services"
                  className="text-[14px] font-medium text-[#65736B] underline decoration-[#B9E8D1] underline-offset-4 transition-colors hover:text-[#17221C]"
                >
                  View our 6 solution pillars
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

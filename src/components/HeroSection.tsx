"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Database,
  MessageSquare,
  Workflow,
} from "lucide-react";
import { MagneticWrapper } from "./MotionPrimitives";

// Lazy-load Three.js scene on client only
const HeroCanvas3D = dynamic(() => import("./HeroCanvas3D"), {
  ssr: false,
});

interface EcosystemPanel {
  id: string;
  label: string;
  caption: string;
  icon: React.ComponentType<{ className?: string }>;
  solidIcon?: boolean;
  desktopPos: string;
  pathD: string;
  hubAnchor: { x: number; y: number };
}

const ECOSYSTEM_PANELS: EcosystemPanel[] = [
  {
    id: "ai-automation",
    label: "AI Automation",
    caption:
      "Intelligent email triage, document extraction, and AI assistants with human oversight.",
    icon: Bot,
    desktopPos: "md:top-2 md:left-0 lg:-left-2",
    pathD: "M248 188 L192 132 H120",
    hubAnchor: { x: 248, y: 188 },
  },
  {
    id: "workflow-integration",
    label: "Workflow Integration",
    caption:
      "Connect WhatsApp, email, spreadsheets, and third-party APIs into unified flows.",
    icon: Workflow,
    desktopPos: "md:top-4 md:right-0 lg:-right-2",
    pathD: "M352 188 L408 132 H480",
    hubAnchor: { x: 352, y: 188 },
  },
  {
    id: "custom-software",
    label: "Custom Software",
    caption:
      "Tailored web portals, internal admin dashboards, and database-driven business apps.",
    icon: Code2,
    solidIcon: true,
    desktopPos: "md:top-1/2 md:-left-4 md:-translate-y-1/2",
    pathD: "M225 236 H135",
    hubAnchor: { x: 225, y: 236 },
  },
  {
    id: "business-operations",
    label: "Business Operations",
    caption:
      "Streamline CRM pipelines, HR attendance, payroll processing, and automated billing.",
    icon: Activity,
    desktopPos: "md:bottom-4 md:left-4 lg:left-2",
    pathD: "M248 282 L198 344 H140",
    hubAnchor: { x: 248, y: 282 },
  },
  {
    id: "data-intelligence",
    label: "Data Intelligence",
    caption:
      "Structured PostgreSQL pipelines, scheduled Excel reporting, and Power BI visibility.",
    icon: Database,
    desktopPos: "md:bottom-6 md:right-0 lg:-right-2",
    pathD: "M352 282 L408 344 H478",
    hubAnchor: { x: 352, y: 282 },
  },
];

const HEADLINE_WORDS_LINE1 = ["Make", "Your", "Business", "Work", "Smarter."];
const HEADLINE_WORDS_LINE2 = ["Not", "Harder."];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState<string>("ai-automation");
  const [isDesktop, setIsDesktop] = useState(false);
  const [mouseTilt, setMouseTilt] = useState({ rotateX: 0, rotateY: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Scroll-controlled 3D transformations
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const ecosystemY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const hubRotateZ = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const topCapLift = useTransform(scrollYProgress, [0, 1], [36, 52]);

  // Master GSAP Hero Choreography Sequence
  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Background aura & eyebrow reveal
      tl.fromTo(
        ".hero-bg-aura",
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.7 },
        0
      )
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.08
        )
        // 2. Central FLOW AI hub scales in
        .fromTo(
          ".hero-central-hub",
          { opacity: 0, scale: 0.82 },
          { opacity: 1, scale: 1, duration: 0.75, ease: "back.out(1.2)" },
          0.12
        )
        // 3. Word-by-word masked headline reveal
        .fromTo(
          ".hero-word",
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.045 },
          0.18
        )
        // 4. Circuit lines draw progressively
        .fromTo(
          ".hero-circuit-draw",
          { strokeDashoffset: 260 },
          { strokeDashoffset: 0, duration: 0.85, stagger: 0.07, ease: "power2.inOut" },
          0.35
        )
        // 5. Floating translucent interface panels reveal in sequence
        .fromTo(
          ".hero-floating-panel",
          { opacity: 0, y: 16, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.08 },
          0.48
        )
        // 6. Supporting description & CTA buttons enter
        .fromTo(
          ".hero-subcopy",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55 },
          0.55
        )
        .fromTo(
          ".hero-cta-group",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55 },
          0.68
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const activeNode =
    ECOSYSTEM_PANELS.find((n) => n.id === activeNodeId) ?? ECOSYSTEM_PANELS[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerRef.current = { x: nx * 2, y: ny * 2 };
    setMouseTilt({
      rotateX: -ny * 7,
      rotateY: nx * 8,
    });
  };

  const handleMouseLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    setMouseTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden bg-[#FFFFFF] pt-24 pb-8 sm:pt-28 sm:pb-8 lg:pt-30 lg:pb-10"
    >
      {/* Background Architectural Grid + Atmospheric Mint Aura */}
      <div
        aria-hidden="true"
        className="hero-bg-aura pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="bg-architectural-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_60%_30%,black_25%,transparent_80%)]" />
        <svg
          className="absolute -top-12 right-[-8%] h-[680px] w-[860px] opacity-85"
          viewBox="0 0 860 680"
          fill="none"
        >
          <defs>
            <radialGradient id="heroMintGlow" cx="62%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#B9E8D1" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#B9E8D1" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="heroWave" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B9E8D1" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#159B68" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <circle cx="520" cy="310" r="320" fill="url(#heroMintGlow)" />
          <path
            d="M360 -40 C480 120, 740 120, 880 280 L880 560 C720 460, 560 510, 440 660"
            stroke="url(#heroWave)"
            strokeWidth="52"
            strokeLinecap="round"
            opacity="0.32"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="hero-eyebrow inline-flex items-center gap-2.5 rounded-full border border-[#B9E8D1] bg-[#B9E8D1]/25 px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                {!prefersReduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#159B68] opacity-65" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#159B68]" />
              </span>
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#17221C] uppercase">
                Business Automation &amp; Digital Solutions
              </span>
            </div>

            {/* Word-by-word masked headline */}
            <h1 className="font-heading mt-6 text-[2.35rem] leading-[1.07] font-bold tracking-[-0.035em] text-[#17221C] sm:text-[3.2rem] xl:text-[3.7rem]">
              <span className="block">
                {HEADLINE_WORDS_LINE1.map((word) => (
                  <span
                    key={word}
                    className="mr-[0.26em] inline-block overflow-hidden align-bottom"
                  >
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
              </span>
              <span className="relative mt-1 inline-block text-[#159B68]">
                {HEADLINE_WORDS_LINE2.map((word) => (
                  <span
                    key={word}
                    className="mr-[0.24em] inline-block overflow-hidden align-bottom"
                  >
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 240 12"
                  fill="none"
                  className="absolute -bottom-1 left-0 h-2.5 w-[96%]"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M3 9C70 3 168 2 237 8"
                    stroke="#B9E8D1"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
                  />
                </motion.svg>
              </span>
            </h1>

            <p className="hero-subcopy mt-6 max-w-xl text-[16.5px] leading-[1.7] text-[#65736B] sm:text-[18px]">
              We simplify business operations through intelligent automation,
              AI-powered workflows and custom digital solutions that help
              businesses save time, work efficiently and grow smarter.
            </p>

            <div className="hero-cta-group mt-8 flex flex-wrap items-center gap-4">
              <MagneticWrapper>
                <a
                  href="#services"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#159B68] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(21,155,104,0.58)] transition-all duration-200 hover:bg-[#118257] hover:shadow-[0_18px_34px_-10px_rgba(21,155,104,0.65)]"
                >
                  <span>Explore Our Solutions</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.16}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#E7ECE9] bg-white px-7 py-3.5 text-[15px] font-semibold text-[#17221C] shadow-[0_6px_18px_-10px_rgba(23,34,28,0.12)] transition-all duration-200 hover:border-[#159B68]/50 hover:bg-[#F5F8F6]"
                >
                  <MessageSquare className="h-4 w-4 text-[#159B68]" />
                  <span>Let&apos;s Talk</span>
                </a>
              </MagneticWrapper>
            </div>

            <p className="hero-subcopy mt-7 text-[13px] font-medium tracking-wide text-[#65736B]">
              <span className="font-heading font-bold text-[#17221C]">
                FLOW AI
              </span>{" "}
              <span className="mx-1.5 text-[#159B68]">•</span> Build Less. Scale
              Smarter.
            </p>
          </div>

          {/* Right Column: Interactive 3D Automation Ecosystem */}
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              perspective: 1400,
              y: prefersReduced ? 0 : ecosystemY,
            }}
            className="relative lg:col-span-6"
          >
            <motion.div
              animate={
                prefersReduced
                  ? {}
                  : {
                      rotateX: mouseTilt.rotateX,
                      rotateY: mouseTilt.rotateY,
                    }
              }
              transition={{ type: "spring", stiffness: 150, damping: 22 }}
              className="preserve-3d relative mx-auto flex min-h-[420px] w-full max-w-[600px] flex-col items-center justify-center md:min-h-[470px]"
            >
              {/* Lazy-loaded Three.js WebGL Geometric Rings & Particles (Desktop only) */}
              {isDesktop && !prefersReduced && (
                <HeroCanvas3D pointerRef={pointerRef} />
              )}

              {/* Soft Central Mint Atmospheric Backlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(185,232,209,0.72) 0%, rgba(21,155,104,0.16) 50%, rgba(255,255,255,0) 75%)",
                }}
              />

              {/* Lightweight orbital rings visible on mobile & desktop */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 320"
                fill="none"
                className="pointer-events-none absolute top-4 left-1/2 z-10 h-[240px] w-[240px] -translate-x-1/2 md:hidden"
              >
                <circle
                  cx="160"
                  cy="160"
                  r="138"
                  stroke="#D6E9DE"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="102"
                  stroke="#B9E8D1"
                  strokeWidth="1.2"
                  strokeDasharray="3 7"
                />
              </svg>

              {/* Animated SVG Orbital Rings, Progressive Circuit Lines & Path-Following Particles */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 470"
                fill="none"
                className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
              >
                {/* Slow rotating concentric geometric orbital rings */}
                <motion.g
                  animate={prefersReduced ? {} : { rotate: 360 }}
                  transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "300px", originY: "235px" }}
                >
                  <circle
                    cx="300"
                    cy="235"
                    r="164"
                    stroke="#D6E9DE"
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                  />
                </motion.g>
                <motion.g
                  animate={prefersReduced ? {} : { rotate: -360 }}
                  transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "300px", originY: "235px" }}
                >
                  <circle
                    cx="300"
                    cy="235"
                    r="122"
                    stroke="#B9E8D1"
                    strokeWidth="1.2"
                    strokeDasharray="3 7"
                  />
                </motion.g>

                {/* 5 Progressive Emerald Circuit Lines + Continuous Traveling Data Particles */}
                {ECOSYSTEM_PANELS.map((panel, idx) => {
                  const isActive = activeNodeId === panel.id;
                  return (
                    <g key={panel.id}>
                      <path
                        d={panel.pathD}
                        stroke={isActive ? "#159B68" : "#B9E8D1"}
                        strokeWidth={isActive ? "2.4" : "1.6"}
                        strokeDasharray="260"
                        className="hero-circuit-draw"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {!prefersReduced && (
                        <circle
                          r={isActive ? "4" : "3"}
                          fill="#159B68"
                          opacity={isActive ? "1" : "0.75"}
                        >
                          <animateMotion
                            dur={`${2.5 + idx * 0.35}s`}
                            repeatCount="indefinite"
                            path={panel.pathD}
                          />
                        </circle>
                      )}
                      <circle
                        cx={panel.hubAnchor.x}
                        cy={panel.hubAnchor.y}
                        r="4"
                        fill="#159B68"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Central FLOW AI Geometric 3D Hub */}
              <motion.div
                className="hero-central-hub preserve-3d relative z-20 my-4 flex h-[220px] w-[220px] items-center justify-center md:my-0 md:h-[250px] md:w-[250px]"
                style={{
                  perspective: 900,
                  rotateZ: prefersReduced ? 0 : hubRotateZ,
                }}
              >
                <div className="iso-plane relative h-[152px] w-[152px] md:h-[168px] md:w-[168px]">
                  {/* Ground shadow */}
                  <div
                    className="absolute -inset-4 rounded-[34px] bg-[#17221C]/22 blur-xl"
                    style={{ transform: "translateZ(-28px)" }}
                  />

                  {/* Layer 1: Dark Graphite Base Plate */}
                  <div
                    className="absolute inset-0 rounded-[28px] border border-[#2C4236] bg-gradient-to-br from-[#1C2A22] via-[#132019] to-[#0B140F] shadow-[0_24px_40px_rgba(23,34,28,0.45)]"
                    style={{ transform: "translateZ(0px)" }}
                  />

                  {/* Layer 2: Emerald Circuit Bus Plate */}
                  <div
                    className="absolute inset-1.5 rounded-[24px] border border-[#159B68]/55 bg-gradient-to-br from-[#163628] via-[#11271D] to-[#0C1913] shadow-[0_0_28px_rgba(21,155,104,0.28)]"
                    style={{ transform: "translateZ(18px)" }}
                  >
                    <div className="absolute inset-3 rounded-[16px] border border-[#B9E8D1]/20" />
                    <span className="absolute top-3 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#159B68] shadow-[0_0_10px_#159B68]" />
                    <span className="absolute bottom-3 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#B9E8D1] shadow-[0_0_10px_#B9E8D1]" />
                  </div>

                  {/* Layer 3: Frosted Translucent Mint-Glass Crystal Plate */}
                  <motion.div
                    className="absolute inset-1 rounded-[26px] border-[1.5px] border-white/85 bg-gradient-to-br from-white/75 via-[#B9E8D1]/45 to-[#159B68]/35 shadow-[0_18px_40px_-10px_rgba(21,155,104,0.4),inset_0_1px_12px_rgba(255,255,255,0.85)]"
                    style={{
                      translateZ: prefersReduced ? 38 : topCapLift,
                    }}
                  >
                    <div className="absolute inset-2.5 rounded-[18px] border border-white/60 bg-gradient-to-tr from-[#159B68]/15 via-transparent to-white/50" />
                  </motion.div>

                  {/* Layer 4: Floating FLOW AI Geometric Emblem (outer wrapper holds translateZ above Layer 3) */}
                  <div
                    className="preserve-3d pointer-events-none absolute inset-0 flex items-center justify-center"
                    style={{ transform: "translateZ(72px)" }}
                  >
                    <motion.div
                      animate={
                        prefersReduced
                          ? {}
                          : { y: [-3, 3, -3] }
                      }
                      transition={{
                        duration: 4.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white/88 shadow-[0_16px_32px_rgba(21,155,104,0.34)] ring-1 ring-white"
                    >
                      <svg
                        viewBox="0 0 100 100"
                        className="h-16 w-16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M50 13 L44.5 13 L43.5 20.8 A29.5 29.5 0 0 0 36 23.4 L29.8 18.2 L24 23 L28.4 30.2 A29.5 29.5 0 0 0 23 37.8 L15.2 35.8 L13.2 43.2 L20.8 46.4 A29.5 29.5 0 0 0 20.8 53.6 L13.2 56.8 L15.2 64.2 L23 62.2 A29.5 29.5 0 0 0 28.4 69.8 L24 77 L29.8 81.8 L36 76.6 A29.5 29.5 0 0 0 43.5 79.2 L44.5 87 L50 87 L50 71 A21 21 0 0 1 50 29 Z"
                          fill="#17221C"
                        />
                        <path
                          d="M50 24.5 A25.5 25.5 0 0 0 50 75.5"
                          stroke="#159B68"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                        <rect
                          x="37.5"
                          y="37.5"
                          width="25"
                          height="25"
                          rx="6"
                          fill="#159B68"
                        />
                        <circle cx="50" cy="50" r="6" fill="#FFFFFF" />
                        <path
                          d="M62.5 42 H69 L77.5 33.5"
                          stroke="#17221C"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="80"
                          cy="31"
                          r="3.4"
                          stroke="#17221C"
                          strokeWidth="2.4"
                          fill="#B9E8D1"
                        />
                        <path
                          d="M62.5 47.5 H83"
                          stroke="#159B68"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="86.5"
                          cy="47.5"
                          r="3.4"
                          stroke="#159B68"
                          strokeWidth="2.4"
                          fill="#FFFFFF"
                        />
                        <path
                          d="M62.5 53 H69.5 L75.5 59 H80.5"
                          stroke="#17221C"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="84"
                          cy="59"
                          r="3.4"
                          stroke="#17221C"
                          strokeWidth="2.4"
                          fill="#B9E8D1"
                        />
                        <path
                          d="M62.5 58 H67.5 L75 65.5"
                          stroke="#159B68"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="77.5"
                          cy="68"
                          r="3.4"
                          stroke="#159B68"
                          strokeWidth="2.4"
                          fill="#FFFFFF"
                        />
                      </svg>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* 5 Surrounding Floating Translucent Interface Panels */}
              <div className="mt-2 grid w-full grid-cols-1 gap-2.5 md:mt-0 md:block">
                {ECOSYSTEM_PANELS.map((panel, idx) => {
                  const Icon = panel.icon;
                  const isActive = activeNodeId === panel.id;
                  return (
                    <motion.button
                      key={panel.id}
                      type="button"
                      onClick={() => setActiveNodeId(panel.id)}
                      onMouseEnter={() => setActiveNodeId(panel.id)}
                      animate={
                        prefersReduced
                          ? {}
                          : { y: idx % 2 === 0 ? [-2.5, 2.5, -2.5] : [2.5, -2.5, 2.5] }
                      }
                      transition={{
                        duration: 5 + idx * 0.45,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`hero-floating-panel group flex items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left backdrop-blur-xl transition-all duration-200 md:absolute md:z-30 md:min-w-[186px] ${
                        panel.desktopPos
                      } ${
                        isActive
                          ? "border-[#159B68]/70 bg-white/95 shadow-[0_18px_36px_-14px_rgba(21,155,104,0.36)]"
                          : "border-[#E7ECE9] bg-white/85 shadow-[0_14px_28px_-16px_rgba(23,34,28,0.14)] hover:border-[#159B68]/45 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            panel.solidIcon || isActive
                              ? "bg-[#159B68] text-white shadow-[0_6px_14px_-4px_rgba(21,155,104,0.45)]"
                              : "bg-[#B9E8D1]/45 text-[#159B68]"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-heading text-[13px] leading-snug font-semibold text-[#17221C]">
                          {panel.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? "text-[#159B68]" : "text-[#65736B]"
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Focused Active Node Readout */}
            <div className="mx-auto mt-3 max-w-md rounded-2xl border border-[#E7ECE9] bg-white/92 px-4 py-3 text-center shadow-[0_10px_28px_-16px_rgba(23,34,28,0.12)] backdrop-blur-md">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#159B68] uppercase">
                {activeNode.label}
              </p>
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#65736B]">
                {activeNode.caption}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

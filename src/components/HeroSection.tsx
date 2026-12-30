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
  CheckCircle2,
  Code2,
  Database,
  FileText,
  FormInput,
  Mail,
  MessageSquare,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { MagneticWrapper } from "./MotionPrimitives";

const HeroCanvas3D = dynamic(() => import("./HeroCanvas3D"), {
  ssr: false,
});

interface EcosystemPanel {
  id: string;
  label: string;
  taskLabel: string;
  doneLabel: string;
  caption: string;
  icon: React.ComponentType<{ className?: string }>;
  taskIcon: React.ComponentType<{ className?: string }>;
  solidIcon?: boolean;
  desktopPos: string;
  pathD: string;
  hubAnchor: { x: number; y: number };
}

const ECOSYSTEM_PANELS: EcosystemPanel[] = [
  {
    id: "ai-automation",
    label: "AI Automation",
    taskLabel: "Email",
    doneLabel: "Sorted",
    caption:
      "Incoming emails classified, extracted, and routed with human oversight.",
    icon: Bot,
    taskIcon: Mail,
    desktopPos: "md:top-2 md:left-0 lg:-left-2",
    pathD: "M246 186 L192 132 H116",
    hubAnchor: { x: 246, y: 186 },
  },
  {
    id: "workflow-integration",
    label: "Workflow Integration",
    taskLabel: "Form",
    doneLabel: "Synced",
    caption:
      "Forms, WhatsApp, spreadsheets, and APIs connected into unified flows.",
    icon: Workflow,
    taskIcon: FormInput,
    desktopPos: "md:top-4 md:right-0 lg:-right-2",
    pathD: "M354 186 L408 132 H484",
    hubAnchor: { x: 354, y: 186 },
  },
  {
    id: "custom-software",
    label: "Custom Software",
    taskLabel: "Portal",
    doneLabel: "Built",
    caption:
      "Tailored web portals, admin dashboards, and database-driven apps.",
    icon: Code2,
    taskIcon: Zap,
    solidIcon: true,
    desktopPos: "md:top-1/2 md:-left-6 md:-translate-y-1/2",
    pathD: "M220 235 H132",
    hubAnchor: { x: 220, y: 235 },
  },
  {
    id: "business-operations",
    label: "Business Operations",
    taskLabel: "Invoice",
    doneLabel: "Approved",
    caption:
      "CRM pipelines, HR attendance, payroll prep, and billing automated.",
    icon: Activity,
    taskIcon: FileText,
    desktopPos: "md:bottom-4 md:left-2 lg:left-0",
    pathD: "M246 284 L196 344 H136",
    hubAnchor: { x: 246, y: 284 },
  },
  {
    id: "data-intelligence",
    label: "Data Intelligence",
    taskLabel: "Report",
    doneLabel: "Sent",
    caption:
      "Structured PostgreSQL pipelines, Excel reports, and live dashboards.",
    icon: Database,
    taskIcon: Sparkles,
    desktopPos: "md:bottom-6 md:right-0 lg:-right-2",
    pathD: "M354 284 L408 344 H480",
    hubAnchor: { x: 354, y: 284 },
  },
];

const HEADLINE_WORDS_LINE1 = ["Make", "Your", "Business", "Work", "Smarter."];
const HEADLINE_WORDS_LINE2 = ["Not", "Harder."];

const OUTER_RING_PATH = "M 300 69 A 166 166 0 1 1 299.9 69 Z";
const INNER_RING_PATH = "M 300 109 A 126 126 0 1 1 299.9 109 Z";

type StoryPhase = "inbound" | "scan" | "done";

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [storyPhase, setStoryPhase] = useState<StoryPhase>("done");
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [inView, setInView] = useState(true);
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

  // Pause hero loops when off screen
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

  // Scroll-controlled 3D transformations
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const ecosystemY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const hubRotateZ = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const topCapScrollLift = useTransform(scrollYProgress, [0, 1], [36, 52]);

  // Master GSAP Hero Choreography Sequence
  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-bg-aura",
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.65 },
        0
      )
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.48 },
          0.08
        )
        .fromTo(
          ".hero-central-hub",
          { opacity: 0, scale: 0.84 },
          { opacity: 1, scale: 1, duration: 0.72, ease: "back.out(1.2)" },
          0.12
        )
        .fromTo(
          ".hero-word",
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.045 },
          0.18
        )
        .fromTo(
          ".hero-circuit-draw",
          { strokeDashoffset: 260 },
          {
            strokeDashoffset: 0,
            duration: 0.8,
            stagger: 0.07,
            ease: "power2.inOut",
          },
          0.32
        )
        .fromTo(
          ".hero-floating-panel",
          { opacity: 0, y: 14, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.07 },
          0.44
        )
        .fromTo(
          ".hero-subcopy",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.52
        )
        .fromTo(
          ".hero-cta-group",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.62
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  // ~8s Story Animation Loop (1.6s per panel x 5 panels = 8.0s), pauses off-screen & on user hover/tap
  useEffect(() => {
    if (prefersReduced || !inView || isPausedByUser) return;

    let phaseStep = 0;
    setStoryPhase("inbound");

    const interval = window.setInterval(() => {
      phaseStep = (phaseStep + 1) % 3;
      if (phaseStep === 0) {
        setActiveIndex((prev) => (prev + 1) % ECOSYSTEM_PANELS.length);
        setStoryPhase("inbound");
      } else if (phaseStep === 1) {
        setStoryPhase("scan");
      } else {
        setStoryPhase("done");
      }
    }, 540);

    return () => window.clearInterval(interval);
  }, [prefersReduced, inView, isPausedByUser]);

  const activeNode = ECOSYSTEM_PANELS[activeIndex] ?? ECOSYSTEM_PANELS[0];
  const ActiveTaskIcon = activeNode.taskIcon;
  const animationsRunning = inView && !prefersReduced;

  const handleSelectPanel = (idx: number) => {
    setActiveIndex(idx);
    setIsPausedByUser(true);
    setStoryPhase("done");
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !isDesktop) return;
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
    setIsPausedByUser(false);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#EDF7F1] via-[#F7FBF9] to-[#E3F3EA] pt-24 pb-8 sm:pt-28 sm:pb-8 lg:pt-30 lg:pb-10"
    >
      {/* Richer Emerald & Mint Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="hero-bg-aura pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(21,155,104,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(21,155,104,0.06) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "radial-gradient(ellipse at 65% 40%, black 35%, transparent 82%)",
          }}
        />
        <svg
          className="absolute -top-12 right-[-6%] h-[700px] w-[900px] opacity-95"
          viewBox="0 0 900 700"
          fill="none"
        >
          <defs>
            <radialGradient id="heroEmeraldAura" cx="62%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#159B68" stopOpacity="0.24" />
              <stop offset="45%" stopColor="#B9E8D1" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="heroWave" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#159B68" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#B9E8D1" stopOpacity="0.42" />
            </linearGradient>
          </defs>
          <circle cx="540" cy="315" r="340" fill="url(#heroEmeraldAura)" />
          <path
            d="M360 -40 C480 120, 740 120, 900 280 L900 580 C720 470, 560 520, 440 670"
            stroke="url(#heroWave)"
            strokeWidth="56"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="hero-eyebrow inline-flex items-center gap-2.5 rounded-full border border-[#159B68]/25 bg-white/85 px-4 py-1.5 shadow-[0_6px_16px_-10px_rgba(21,155,104,0.3)] backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                {animationsRunning && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#159B68] opacity-70" />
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
                {/* Gold accent underline */}
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 240 12"
                  fill="none"
                  className="absolute -bottom-1 left-0 h-2.5 w-[96%]"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M3 9C70 3 168 2 237 8"
                    stroke="#F4B400"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
                  />
                </motion.svg>
              </span>
            </h1>

            <p className="hero-subcopy mt-6 max-w-xl text-[16.5px] leading-[1.7] text-[#4E5C54] sm:text-[18px]">
              We simplify business operations through intelligent automation,
              AI-powered workflows and custom digital solutions that help
              businesses save time, work efficiently and grow smarter.
            </p>

            <div className="hero-cta-group mt-8 flex flex-wrap items-center gap-4">
              <MagneticWrapper>
                <a
                  href="#services"
                  className="btn-emerald-gradient group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-semibold text-white"
                >
                  <span>Explore Our Solutions</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.16}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#B9E8D1] bg-gradient-to-b from-white to-[#ECF8F2] px-7 py-3.5 text-[15px] font-semibold text-[#17221C] shadow-[0_8px_20px_-10px_rgba(21,155,104,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#159B68] hover:to-[#E2F4EA]"
                >
                  <MessageSquare className="h-4 w-4 text-[#159B68]" />
                  <span>Let&apos;s Talk</span>
                </a>
              </MagneticWrapper>
            </div>

            <p className="hero-subcopy mt-7 text-[13px] font-medium tracking-wide text-[#4E5C54]">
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
              className="preserve-3d relative mx-auto flex min-h-[430px] w-full max-w-[600px] flex-col items-center justify-center md:min-h-[480px]"
            >
              {/* Lazy-loaded Three.js WebGL 3D Layer (Desktop only) */}
              {isDesktop && animationsRunning && (
                <HeroCanvas3D pointerRef={pointerRef} />
              )}

              {/* Richer Central Emerald & Mint Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-85 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(21,155,104,0.28) 0%, rgba(185,232,209,0.7) 45%, rgba(255,255,255,0) 76%)",
                }}
              />

              {/* Mobile Lightweight Concentric Orbital Rings with Moving Gold/Emerald Dots */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 320"
                fill="none"
                className="pointer-events-none absolute top-3 left-1/2 z-10 h-[240px] w-[240px] -translate-x-1/2 md:hidden"
              >
                <path
                  d="M160 22 A138 138 0 1 1 159.9 22 Z"
                  stroke="#B9E8D1"
                  strokeWidth="1.5"
                  strokeDasharray="6 7"
                />
                <path
                  d="M160 58 A102 102 0 1 1 159.9 58 Z"
                  stroke="#159B68"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                  strokeDasharray="4 6"
                />
                {animationsRunning && (
                  <>
                    <circle r="4" fill="#159B68">
                      <animateMotion
                        dur="6s"
                        repeatCount="indefinite"
                        path="M160 22 A138 138 0 1 1 159.9 22 Z"
                      />
                    </circle>
                    <circle r="3.5" fill="#118257">
                      <animateMotion
                        dur="4.8s"
                        repeatCount="indefinite"
                        path="M160 58 A102 102 0 1 1 159.9 58 Z"
                      />
                    </circle>
                  </>
                )}
              </svg>

              {/* Desktop Animated SVG Orbital Rings, Moving Connecting Dots & Circuit Pulses */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 480"
                fill="none"
                className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
              >
                {/* Rotating outer orbital ring + moving gold & emerald dots */}
                <motion.g
                  animate={animationsRunning ? { rotate: 360 } : {}}
                  transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "300px", originY: "235px" }}
                >
                  <path
                    d={OUTER_RING_PATH}
                    stroke="#A6DFC1"
                    strokeWidth="1.5"
                    strokeDasharray="8 8"
                  />
                </motion.g>
                {animationsRunning && (
                  <>
                    <circle r="4.5" fill="#159B68">
                      <animateMotion
                        dur="7.5s"
                        repeatCount="indefinite"
                        path={OUTER_RING_PATH}
                      />
                    </circle>
                    <circle r="4" fill="#B9E8D1">
                      <animateMotion
                        dur="7.5s"
                        begin="-3.75s"
                        repeatCount="indefinite"
                        path={OUTER_RING_PATH}
                      />
                    </circle>
                  </>
                )}

                {/* Counter-rotating inner orbital ring + moving connecting dot */}
                <motion.g
                  animate={animationsRunning ? { rotate: -360 } : {}}
                  transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "300px", originY: "235px" }}
                >
                  <path
                    d={INNER_RING_PATH}
                    stroke="#159B68"
                    strokeOpacity="0.48"
                    strokeWidth="1.4"
                    strokeDasharray="4 6"
                  />
                </motion.g>
                {animationsRunning && (
                  <circle r="3.8" fill="#159B68">
                    <animateMotion
                      dur="5.5s"
                      repeatCount="indefinite"
                      path={INNER_RING_PATH}
                    />
                  </circle>
                )}

                {/* 5 Exact Circuit Paths Connecting Hub to Each Card */}
                {ECOSYSTEM_PANELS.map((panel, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <g key={panel.id}>
                      <path
                        d={panel.pathD}
                        stroke={isActive ? "#159B68" : "#9FD7B9"}
                        strokeWidth={isActive ? "2.5" : "1.7"}
                        strokeDasharray="260"
                        className="hero-circuit-draw"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {animationsRunning && (
                        <circle
                          r={isActive ? "4.6" : "3"}
                          fill={isActive ? "#159B68" : "#7AC8A1"}
                          opacity={isActive ? "1" : "0.75"}
                        >
                          <animateMotion
                            dur={isActive ? "1.35s" : `${2.8 + idx * 0.35}s`}
                            repeatCount="indefinite"
                            path={panel.pathD}
                          />
                        </circle>
                      )}
                      <circle
                        cx={panel.hubAnchor.x}
                        cy={panel.hubAnchor.y}
                        r={isActive ? "5" : "4"}
                        fill={isActive ? "#159B68" : "#7AC8A1"}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Central FLOW AI Geometric 3D Hub (layers separate & gold-scan on story "scan" phase) */}
              <motion.div
                className="hero-central-hub preserve-3d relative z-20 my-4 flex h-[210px] w-[210px] items-center justify-center md:my-0 md:h-[236px] md:w-[236px]"
                style={{
                  perspective: 900,
                  rotateZ: prefersReduced ? 0 : hubRotateZ,
                }}
              >
                <div className="iso-plane relative h-[144px] w-[144px] md:h-[160px] md:w-[160px]">
                  <div
                    className="absolute -inset-4 rounded-[34px] bg-[#159B68]/25 blur-xl"
                    style={{ transform: "translateZ(-28px)" }}
                  />

                  {/* Layer 1: Dark Graphite Base */}
                  <div
                    className="absolute inset-0 rounded-[28px] border border-[#2C4236] bg-gradient-to-br from-[#1C2A22] via-[#132019] to-[#0B140F] shadow-[0_24px_40px_rgba(23,34,28,0.45)]"
                    style={{ transform: "translateZ(0px)" }}
                  />

                  {/* Layer 2: Emerald Circuit Scan Plate */}
                  <div
                    className={`absolute inset-1.5 rounded-[24px] border bg-gradient-to-br from-[#163628] via-[#11271D] to-[#0C1913] transition-all duration-300 ${
                      storyPhase === "scan"
                        ? "border-[#B9E8D1] shadow-[0_0_32px_rgba(21,155,104,0.55)]"
                        : "border-[#159B68]/65 shadow-[0_0_28px_rgba(21,155,104,0.32)]"
                    }`}
                    style={{
                      transform:
                        storyPhase === "scan" && !prefersReduced
                          ? "translateZ(26px)"
                          : "translateZ(18px)",
                    }}
                  >
                    <div className="absolute inset-3 rounded-[16px] border border-[#B9E8D1]/25" />
                    <span
                      className={`absolute top-3 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full transition-colors ${
                        storyPhase === "scan"
                          ? "bg-[#B9E8D1] shadow-[0_0_12px_#B9E8D1]"
                          : "bg-[#159B68] shadow-[0_0_10px_#159B68]"
                      }`}
                    />
                    <span className="absolute bottom-3 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#B9E8D1]" />
                  </div>

                  {/* Layer 3: Frosted Translucent Mint-Glass Crystal Cap */}
                  <motion.div
                    className={`absolute inset-1 rounded-[26px] border-[1.5px] bg-gradient-to-br from-white/80 via-[#B9E8D1]/50 to-[#159B68]/40 shadow-[0_18px_40px_-10px_rgba(21,155,104,0.42),inset_0_1px_12px_rgba(255,255,255,0.85)] transition-colors duration-300 ${
                      storyPhase === "scan"
                        ? "border-[#159B68]"
                        : "border-white/90"
                    }`}
                    style={{
                      translateZ: prefersReduced
                        ? 38
                        : storyPhase === "scan"
                        ? 54
                        : topCapScrollLift,
                    }}
                  >
                    <div className="absolute inset-2.5 rounded-[18px] border border-white/60 bg-gradient-to-tr from-[#159B68]/15 via-transparent to-white/50" />
                  </motion.div>

                  {/* Layer 4: Floating FLOW AI Emblem */}
                  <div
                    className="preserve-3d pointer-events-none absolute inset-0 flex items-center justify-center"
                    style={{ transform: "translateZ(74px)" }}
                  >
                    <motion.div
                      animate={
                        animationsRunning
                          ? { y: [-3, 3, -3] }
                          : {}
                      }
                      transition={{
                        duration: 4.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex h-22 w-22 items-center justify-center rounded-2xl bg-white/92 shadow-[0_16px_32px_rgba(21,155,104,0.34)] ring-1 ring-white"
                    >
                      <svg
                        viewBox="0 0 100 100"
                        className="h-15 w-15"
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
                          stroke="#159B68"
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
                          stroke="#159B68"
                          strokeWidth="2.4"
                          fill="#159B68"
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

              {/* 5 Surrounding Floating Translucent Interface Panels (never covered by hub) */}
              <div className="mt-2 grid w-full grid-cols-1 gap-2.5 md:mt-0 md:block">
                {ECOSYSTEM_PANELS.map((panel, idx) => {
                  const Icon = panel.icon;
                  const TaskIcon = panel.taskIcon;
                  const isActive = activeIndex === idx;
                  const isDone = isActive && storyPhase === "done";

                  return (
                    <motion.button
                      key={panel.id}
                      type="button"
                      onClick={() => handleSelectPanel(idx)}
                      onMouseEnter={() => handleSelectPanel(idx)}
                      animate={
                        animationsRunning
                          ? { y: idx % 2 === 0 ? [-2.5, 2.5, -2.5] : [2.5, -2.5, 2.5] }
                          : {}
                      }
                      transition={{
                        duration: 5 + idx * 0.45,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`hero-floating-panel group flex items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left backdrop-blur-xl transition-all duration-200 active:scale-[0.98] md:absolute md:z-30 md:min-w-[186px] ${
                        panel.desktopPos
                      } ${
                        isActive
                          ? "border-[#159B68] bg-white/95 shadow-[0_18px_36px_-14px_rgba(21,155,104,0.34)]"
                          : "border-[#D6E5DC] bg-white/88 shadow-[0_14px_28px_-16px_rgba(23,34,28,0.14)] hover:border-[#159B68]/55 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            panel.solidIcon || isActive
                              ? "bg-gradient-to-br from-[#19B277] to-[#0E7A51] text-white shadow-[0_6px_14px_-4px_rgba(21,155,104,0.45)]"
                              : "bg-[#B9E8D1]/55 text-[#159B68]"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <span className="font-heading block text-[13px] leading-snug font-semibold text-[#17221C]">
                            {panel.label}
                          </span>
                          <span className="mt-0.5 inline-flex items-center gap-1 text-[10.5px] font-medium text-[#65736B]">
                            <TaskIcon className="h-3 w-3 text-[#159B68]" />
                            <span>{panel.taskLabel}</span>
                          </span>
                        </div>
                      </div>

                      {isDone ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#B9E8D1]/55 px-2 py-0.5 text-[10px] font-bold text-[#116947]">
                          <CheckCircle2 className="h-3 w-3 text-[#159B68]" />
                          {panel.doneLabel}
                        </span>
                      ) : (
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#65736B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Live Story Readout Pill with Task Icon */}
            <div className="mx-auto mt-3 flex max-w-md items-center justify-between gap-3 rounded-2xl border border-[#D6E5DC] bg-white/95 px-4 py-3 shadow-[0_12px_28px_-16px_rgba(23,34,28,0.14)] backdrop-blur-md">
              <div className="flex items-center gap-3 text-left">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#159B68]/12 text-[#159B68]">
                  <ActiveTaskIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#159B68] uppercase">
                    {activeNode.label}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-snug text-[#4E5C54]">
                    {activeNode.caption}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-[#B9E8D1] bg-[#EDF8F2] px-2.5 py-1 text-[10.5px] font-bold text-[#159B68]">
                {activeNode.doneLabel}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

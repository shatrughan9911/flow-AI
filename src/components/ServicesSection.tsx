"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  BrainCircuit,
  Calculator,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  FileSpreadsheet,
  GitBranch,
  LayoutDashboard,
  Mail,
  MessageSquare,
  ReceiptText,
  Share2,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users,
  Webhook,
  Workflow,
  X,
} from "lucide-react";
import { SERVICES_DATA, type ServiceItem } from "@/data/flowData";
import { Reveal } from "./MotionPrimitives";
import { SectionWatermark } from "./SectionWatermark";

const ICON_MAP = {
  Workflow,
  BrainCircuit,
  Code2,
  Users,
  ReceiptText,
  Share2,
};

const FLOW_STAGE_META: Record<
  string,
  {
    roles: ["Input", "AI", "Result"];
    icons: [
      React.ComponentType<{ className?: string }>,
      React.ComponentType<{ className?: string }>,
      React.ComponentType<{ className?: string }>,
    ];
  }
> = {
  "office-automation": {
    roles: ["Input", "AI", "Result"],
    icons: [FileSpreadsheet, Sparkles, BarChart3],
  },
  "ai-automation": {
    roles: ["Input", "AI", "Result"],
    icons: [Mail, BrainCircuit, CheckCircle2],
  },
  "web-software": {
    roles: ["Input", "AI", "Result"],
    icons: [LayoutDashboard, Cpu, Database],
  },
  "crm-management": {
    roles: ["Input", "AI", "Result"],
    icons: [UserPlus, GitBranch, TrendingUp],
  },
  "hr-payroll-finance": {
    roles: ["Input", "AI", "Result"],
    icons: [Clock, Calculator, FileCheck2],
  },
  "integration-communication": {
    roles: ["Input", "AI", "Result"],
    icons: [MessageSquare, Webhook, BellRing],
  },
};

interface ServicesSectionProps {
  onSelectServiceForEnquiry: (serviceTitle: string) => void;
}

export function ServicesSection({
  onSelectServiceForEnquiry,
}: ServicesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(SERVICES_DATA[0].id);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [activeModalService, setActiveModalService] =
    useState<ServiceItem | null>(null);
  const [inView, setInView] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const [panelTilt, setPanelTilt] = useState({ rotateX: 0, rotateY: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const prefersReduced = useReducedMotion();

  const activeIndex = SERVICES_DATA.findIndex((s) => s.id === selectedId);
  const activeService = SERVICES_DATA[activeIndex] ?? SERVICES_DATA[0];
  const ActiveIcon = ICON_MAP[activeService.iconName];
  const stageMeta =
    FLOW_STAGE_META[activeService.id] ?? FLOW_STAGE_META["office-automation"];

  // Slight ambient parallax movement on scroll for the background waves
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const waveScrollY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const wavePlayState = inView && !prefersReduced ? "running" : "paused";

  // Fine pointer detection for 3D tilt (desktop hover only, never blocks touch scroll)
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Observe visibility to pause off-screen auto-advance and flow pulse
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance tabs every 6 seconds when visible; stops permanently once visitor interacts
  useEffect(() => {
    if (!inView || prefersReduced || hasInteracted || activeModalService) return;
    const autoTabTimer = window.setInterval(() => {
      setSelectedId((prev) => {
        const idx = SERVICES_DATA.findIndex((s) => s.id === prev);
        const nextIdx = (idx + 1) % SERVICES_DATA.length;
        return SERVICES_DATA[nextIdx].id;
      });
    }, 6000);
    return () => window.clearInterval(autoTabTimer);
  }, [inView, prefersReduced, hasInteracted, activeModalService]);

  // Step highlight cadence synchronized with traveling #F4B400 gold pulse
  useEffect(() => {
    setActiveStep(0);
    if (!inView || prefersReduced) return;
    const stepTimer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 1150);
    return () => window.clearInterval(stepTimer);
  }, [selectedId, inView, prefersReduced]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalService(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const selectServiceByUser = (id: string) => {
    setHasInteracted(true);
    setSelectedId(id);
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIdx = (idx + 1) % SERVICES_DATA.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIdx = (idx - 1 + SERVICES_DATA.length) % SERVICES_DATA.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = SERVICES_DATA.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      selectServiceByUser(SERVICES_DATA[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const handleSwipeStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleSwipeEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      const nextIdx =
        dx < 0
          ? (activeIndex + 1) % SERVICES_DATA.length
          : (activeIndex - 1 + SERVICES_DATA.length) % SERVICES_DATA.length;
      selectServiceByUser(SERVICES_DATA[nextIdx].id);
    }
  };

  const handleFlowPanelMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !finePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPanelTilt({
      rotateX: -ny * 7,
      rotateY: nx * 8,
    });
  };

  const handleFlowPanelMouseLeave = () => {
    setPanelTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleRequestSolution = (service: ServiceItem) => {
    setHasInteracted(true);
    setActiveModalService(null);
    onSelectServiceForEnquiry(service.shortTitle);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#D9EAE0] bg-gradient-to-b from-[#EDF7F2] via-[#F4FAF7] to-[#E9F5EE] pt-22 pb-18 sm:pt-28 sm:pb-24"
    >
      {/* Decorative Ambient Background: Soft Emerald Waves Flowing Slowly (SVG + CSS, clipped, pauses off-screen) */}
      <motion.div
        aria-hidden="true"
        style={{ y: prefersReduced ? 0 : waveScrollY }}
        className="pointer-events-none absolute -inset-y-8 inset-x-0 z-0 overflow-hidden select-none"
      >
        {/* Wave 1 (Desktop & Mobile — single soft wave on mobile) */}
        <svg
          viewBox="0 0 2880 760"
          fill="none"
          preserveAspectRatio="none"
          style={{ animationPlayState: wavePlayState }}
          className="animate-wave-slow absolute inset-y-0 left-0 h-full w-[200%] max-w-none"
        >
          <defs>
            <linearGradient id="svcWaveFillA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#159B68" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#B9E8D1" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path
            d="M0 570 C240 505, 480 635, 720 570 C960 505, 1200 635, 1440 570 C1680 505, 1920 635, 2160 570 C2400 505, 2640 635, 2880 570 L2880 760 L0 760 Z"
            fill="url(#svcWaveFillA)"
          />
          <path
            d="M0 570 C240 505, 480 635, 720 570 C960 505, 1200 635, 1440 570 C1680 505, 1920 635, 2160 570 C2400 505, 2640 635, 2880 570"
            stroke="#159B68"
            strokeOpacity="0.24"
            strokeWidth="1.75"
          />
        </svg>

        {/* Wave 2 (Desktop/Tablet only — counter-flowing soft mint-emerald wave along bottom margin) */}
        <svg
          viewBox="0 0 2880 760"
          fill="none"
          preserveAspectRatio="none"
          style={{ animationPlayState: wavePlayState }}
          className="animate-wave-reverse absolute inset-y-0 left-0 hidden h-full w-[200%] max-w-none md:block"
        >
          <defs>
            <linearGradient id="svcWaveFillB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B9E8D1" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#EDF7F2" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 635 C240 690, 480 580, 720 635 C960 690, 1200 580, 1440 635 C1680 690, 1920 580, 2160 635 C2400 690, 2640 580, 2880 635 L2880 760 L0 760 Z"
            fill="url(#svcWaveFillB)"
          />
          <path
            d="M0 635 C240 690, 480 580, 720 635 C960 690, 1200 580, 1440 635 C1680 690, 1920 580, 2160 635 C2400 690, 2640 580, 2880 635"
            stroke="#159B68"
            strokeOpacity="0.18"
            strokeWidth="1.4"
          />
        </svg>

        {/* Wave 3 (Desktop/Tablet only — quiet upper margin contour wave above heading band) */}
        <svg
          viewBox="0 0 2880 760"
          fill="none"
          preserveAspectRatio="none"
          style={{ animationPlayState: wavePlayState }}
          className="animate-wave-contour absolute inset-y-0 left-0 hidden h-full w-[200%] max-w-none md:block"
        >
          <path
            d="M0 64 C240 30, 480 98, 720 64 C960 30, 1200 98, 1440 64 C1680 30, 1920 98, 2160 64 C2400 30, 2640 98, 2880 64"
            stroke="#159B68"
            strokeOpacity="0.2"
            strokeWidth="1.5"
            strokeDasharray="7 7"
          />
        </svg>
      </motion.div>

      {/* 2px Emerald Outline Background Word (28% opacity + soft fill, clear of heading) */}
      <SectionWatermark
        word="SERVICES"
        variant="light"
        align="top"
        direction="right"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Concise Header (<8 words heading, <15 words description) */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B9E8D1] bg-white/95 px-3.5 py-1 shadow-[0_4px_12px_-6px_rgba(21,155,104,0.28)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#17221C] uppercase">
                Services
              </span>
            </div>
            <h2
              id="services-heading"
              className="font-heading mt-4 text-[2rem] leading-[1.12] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.75rem]"
            >
              Intelligent Solutions. Real Business Impact.
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#4E5C54]">
              Pick a tab to watch automated workflows turn inputs into results.
            </p>
          </div>
        </Reveal>

        {/* 6 Swipeable Tabs with Gliding Emerald Gradient Indicator */}
        <div
          className="mt-10 touch-pan-y"
          onTouchStart={handleSwipeStart}
          onTouchEnd={handleSwipeEnd}
        >
          <div className="flex justify-center">
            <div
              role="tablist"
              aria-label="FLOW AI Service Categories"
              className="grid w-full max-w-6xl grid-cols-2 gap-2 rounded-2xl border border-[#D4E6DC] bg-gradient-to-b from-white to-[#F2F9F5] p-2 shadow-[0_14px_34px_-20px_rgba(21,155,104,0.22)] sm:grid-cols-3 lg:grid-cols-6"
            >
              {SERVICES_DATA.map((service, idx) => {
                const Icon = ICON_MAP[service.iconName];
                const isSelected = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`service-tab-${service.id}`}
                    aria-selected={isSelected}
                    aria-controls={`service-panel-${service.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectServiceByUser(service.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative flex min-h-[46px] items-center justify-center gap-2 overflow-hidden rounded-xl px-2.5 py-2.5 text-center transition-colors duration-200 active:scale-[0.98] ${
                      isSelected
                        ? "text-white"
                        : "text-[#17221C] hover:bg-[#E7F4ED]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="services-tab-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="btn-emerald-gradient absolute inset-0 rounded-xl"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-4 w-4 shrink-0 ${
                        isSelected ? "text-white" : "text-[#159B68]"
                      }`}
                    />
                    <span className="relative z-10 font-heading text-[12px] leading-tight font-semibold sm:text-[12.5px]">
                      {service.tabLabel}
                    </span>
                    {/* Subtle 6s auto-advance progress bar until visitor interacts */}
                    {isSelected &&
                      inView &&
                      !prefersReduced &&
                      !hasInteracted &&
                      !activeModalService && (
                        <motion.span
                          key={`progress-${service.id}`}
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 6, ease: "linear" }}
                          style={{ originX: 0 }}
                          className="absolute inset-x-2 bottom-0.5 z-10 h-[2px] rounded-full bg-[#B9E8D1]"
                        />
                      )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Service Stage: 3D-Tilt Animated Flow Panel + Right Spec Column */}
          <div className="mt-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                role="tabpanel"
                id={`service-panel-${activeService.id}`}
                aria-labelledby={`service-tab-${activeService.id}`}
                initial={
                  prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-8 rounded-3xl border border-[#D4E6DC] bg-gradient-to-br from-white via-[#F9FCFA] to-[#ECF7F1] p-5 shadow-[0_26px_60px_-28px_rgba(21,155,104,0.22)] sm:p-9 lg:grid-cols-12"
              >
                {/* Left Visual: 3D-Tilt Flow Panel (Input -> AI -> Result with Gold #F4B400 Pulse) */}
                <div
                  className="lg:col-span-7"
                  style={{ perspective: 1100 }}
                  onMouseMove={handleFlowPanelMouseMove}
                  onMouseLeave={handleFlowPanelMouseLeave}
                >
                  <motion.div
                    animate={
                      prefersReduced || !finePointer
                        ? {}
                        : {
                            rotateX: panelTilt.rotateX,
                            rotateY: panelTilt.rotateY,
                          }
                    }
                    transition={{ type: "spring", stiffness: 210, damping: 24 }}
                    className="preserve-3d relative overflow-hidden rounded-2xl border border-[#CBE2D4] bg-gradient-to-br from-[#F2FAF6] via-[#E8F5EE] to-[#DFF0E7] p-5 shadow-[0_18px_38px_-22px_rgba(21,155,104,0.3)] sm:p-7"
                  >
                    {/* Subtle Isometric Glass Plates Behind Diagram */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50"
                    >
                      <div
                        className="preserve-3d relative h-40 w-40"
                        style={{ transform: "rotateX(58deg) rotateZ(-45deg)" }}
                      >
                        <div
                          className="absolute inset-0 rounded-3xl border border-[#CBE2D4] bg-white/55"
                          style={{ transform: "translateZ(0px)" }}
                        />
                        <div
                          className="absolute inset-2 rounded-3xl border border-[#B9E8D1] bg-[#B9E8D1]/30"
                          style={{ transform: "translateZ(18px)" }}
                        />
                        <div
                          className="absolute inset-4 rounded-3xl border border-white bg-white/75 shadow-sm"
                          style={{ transform: "translateZ(36px)" }}
                        />
                      </div>
                    </div>

                    {/* Top Visual Bar */}
                    <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold tracking-[0.12em] text-[#4E5C54] uppercase">
                      <span>Service {activeService.number} Pipeline</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B9E8D1] bg-white/95 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#159B68]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
                        Live Flow
                      </span>
                    </div>

                    {/* Animated Input -> AI -> Result Flow Diagram */}
                    <div className="relative z-10 my-7 sm:my-10">
                      {/* Desktop Horizontal Circuit Track + Moving Gold #F4B400 Pulse */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 600 40"
                        fill="none"
                        className="pointer-events-none absolute top-1/2 left-0 hidden h-8 w-full -translate-y-1/2 sm:block"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M78 20 H522"
                          stroke="#BFD9CA"
                          strokeWidth="2.2"
                          strokeDasharray="6 6"
                        />
                        {inView && !prefersReduced && (
                          <circle r="5" fill="#F4B400">
                            <animateMotion
                              dur="2.4s"
                              repeatCount="indefinite"
                              path="M78 20 H522"
                            />
                          </circle>
                        )}
                      </svg>

                      {/* Mobile Vertical Circuit Track + Moving Gold #F4B400 Pulse */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 40 240"
                        fill="none"
                        className="pointer-events-none absolute top-4 bottom-4 left-1/2 h-[calc(100%-2rem)] w-8 -translate-x-1/2 sm:hidden"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M20 12 V228"
                          stroke="#BFD9CA"
                          strokeWidth="2.2"
                          strokeDasharray="5 5"
                        />
                        {inView && !prefersReduced && (
                          <circle r="4.5" fill="#F4B400">
                            <animateMotion
                              dur="2.2s"
                              repeatCount="indefinite"
                              path="M20 12 V228"
                            />
                          </circle>
                        )}
                      </svg>

                      <div className="relative grid gap-4 sm:grid-cols-3 sm:gap-4">
                        {activeService.flowNodes.map((nodeLabel, stepIdx) => {
                          const StageIcon = stageMeta.icons[stepIdx];
                          const roleLabel = stageMeta.roles[stepIdx];
                          const isStepActive = activeStep === stepIdx;
                          return (
                            <div
                              key={nodeLabel}
                              className={`relative rounded-2xl border px-4 py-4 text-center transition-all duration-300 ${
                                isStepActive
                                  ? "border-[#159B68] bg-white shadow-[0_14px_30px_-14px_rgba(21,155,104,0.42)] ring-1 ring-[#159B68]/25"
                                  : "border-[#D4E6DC] bg-white/92"
                              }`}
                            >
                              <div className="flex items-center justify-center gap-1.5">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase transition-colors ${
                                    isStepActive
                                      ? "bg-[#159B68] text-white"
                                      : "bg-[#EDF7F2] text-[#4E5C54]"
                                  }`}
                                >
                                  {roleLabel}
                                </span>
                              </div>

                              <span
                                className={`mx-auto mt-3 flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                                  isStepActive
                                    ? "bg-gradient-to-br from-[#19B277] to-[#0E7A51] text-white shadow-[0_8px_16px_-6px_rgba(21,155,104,0.5)]"
                                    : "bg-[#E6F4EC] text-[#159B68]"
                                }`}
                              >
                                <StageIcon className="h-4.5 w-4.5" />
                              </span>

                              <p className="font-heading mt-2.5 text-[13.5px] font-bold text-[#17221C]">
                                {nodeLabel}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <p className="relative z-10 text-center text-[12px] font-medium text-[#4E5C54]">
                      Input &rarr; AI &rarr; Result automated workflow
                    </p>
                  </motion.div>
                </div>

                {/* Right Content: 3 Keywords + Short Tagline + 1 Gradient Button */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#17221C] text-[#B9E8D1]">
                      <ActiveIcon className="h-5 w-5" />
                    </span>
                    <span className="font-heading text-[11.5px] font-semibold tracking-[0.14em] text-[#159B68] uppercase">
                      Service {activeService.number}
                    </span>
                  </div>

                  <h3 className="font-heading mt-4 text-[1.4rem] leading-[1.2] font-bold text-[#17221C] sm:text-[1.7rem]">
                    {activeService.shortTitle}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-[#4E5C54]">
                    {activeService.shortTagline}
                  </p>

                  {/* 3 Keywords */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeService.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full border border-[#CBE2D4] bg-gradient-to-b from-white to-[#EDF8F2] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#17221C]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>

                  {/* Single Emerald Gradient Action Button */}
                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => {
                        setHasInteracted(true);
                        setActiveModalService(activeService);
                      }}
                      className="btn-emerald-gradient group inline-flex items-center gap-2.5 rounded-full px-6.5 py-3 text-[14px] font-semibold text-white"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Details Only On Click: Service Specification Modal */}
      <AnimatePresence>
        {activeModalService && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={() => setActiveModalService(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17221C]/65 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReduced ? {} : { opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? {} : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D4E6DC] bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E7ECE9] pb-5">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#B9E8D1]/50 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#159B68] uppercase">
                    Service {activeModalService.number} —{" "}
                    {activeModalService.title}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="font-heading mt-3 text-[1.45rem] font-bold text-[#17221C] sm:text-[1.75rem]"
                  >
                    {activeModalService.shortTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalService(null)}
                  aria-label="Close service details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E7ECE9] bg-[#F5F8F6] text-[#17221C] transition-colors hover:border-[#159B68] hover:text-[#159B68]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 text-[15.5px] leading-relaxed text-[#65736B]">
                {activeModalService.description}
              </p>

              <div className="mt-6">
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#17221C] uppercase">
                  Included Capabilities
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {activeModalService.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-center gap-2.5 rounded-xl border border-[#E7ECE9] bg-[#F5F8F6]/70 px-3.5 py-2.5 text-[13.5px] font-medium text-[#17221C]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#159B68]" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#B9E8D1] bg-[#F5F8F6] p-4">
                <p className="text-[13px] leading-relaxed text-[#17221C]">
                  <span className="font-semibold text-[#159B68]">
                    Operational Fit:{" "}
                  </span>
                  {activeModalService.deliverableNote}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalService(null)}
                  className="rounded-full border border-[#E7ECE9] px-5 py-2.5 text-[14px] font-medium text-[#17221C] transition-colors hover:bg-[#F5F8F6]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestSolution(activeModalService)}
                  className="btn-emerald-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold text-white"
                >
                  <span>Request This Solution</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

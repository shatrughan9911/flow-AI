"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

interface FlowLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  variant?: "light" | "dark";
  className?: string;
  /** Navbar mode: stays still at rest, turns cleanly to next tooth on hover/focus/tap */
  triggerKey?: number;
  /** Large-logo continuous mode: rotates 1 tooth (45deg) every 1.5s & powers circuit pulses */
  continuousGear?: boolean;
  /** Highlights 0..4 circuit terminal nodes in gold (used in Contact Signal) */
  litNodesCount?: number;
  /** Faster spin while submitting an enquiry */
  spinning?: boolean;
  /** Shows a confirmation checkmark overlay once server confirms */
  confirmed?: boolean;
  /** Compact icon-only mode */
  hideWordmark?: boolean;
}

const TRACE_PATHS = [
  { d: "M62.5 42 H69 L77.5 33.5", cx: 80, cy: 31, delay: 0.1 },
  { d: "M62.5 47.5 H83", cx: 86.5, cy: 47.5, delay: 0.24 },
  { d: "M62.5 53 H69.5 L75.5 59 H80.5", cx: 84, cy: 59, delay: 0.38 },
  { d: "M62.5 58 H67.5 L75 65.5", cx: 77.5, cy: 68, delay: 0.52 },
] as const;

const TOOTH_STEP_DEG = 45; // 8 evenly spaced teeth => 45deg per tooth

/**
 * Generates an 8-tooth symmetrical outer gear ring centered at exact (50, 50).
 * At 0deg (and every 45deg multiple), the left half matches the original FLOW AI
 * gear teeth (top 12:00, 10:30, 9:00, 7:30, bottom 6:00).
 */
function buildGearTeethPath(): string {
  const cx = 50;
  const cy = 50;
  const teeth = 8;
  const rOuter = 37;
  const rRoot = 28.5;
  const pts: string[] = [];

  for (let i = 0; i < teeth; i++) {
    const base = (i * 2 * Math.PI) / teeth - Math.PI / 2;
    const step = (2 * Math.PI) / teeth;
    const a0 = base - step * 0.2;
    const a1 = base + step * 0.2;
    const a2 = base + step * 0.34;
    const a3 = base + step * 0.66;

    const p0 = [cx + rOuter * Math.cos(a0), cy + rOuter * Math.sin(a0)];
    const p1 = [cx + rOuter * Math.cos(a1), cy + rOuter * Math.sin(a1)];
    const p2 = [cx + rRoot * Math.cos(a2), cy + rRoot * Math.sin(a2)];
    const p3 = [cx + rRoot * Math.cos(a3), cy + rRoot * Math.sin(a3)];

    pts.push(
      `${i === 0 ? "M" : "L"}${p0[0].toFixed(2)} ${p0[1].toFixed(2)}`,
      `L${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`,
      `L${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`,
      `L${p3[0].toFixed(2)} ${p3[1].toFixed(2)}`
    );
  }
  pts.push("Z");
  // Inner circular bore at r=21 (two exact semicircles so SVG arc math never flips center)
  pts.push("M50 29 A21 21 0 0 0 50 71 A21 21 0 0 0 50 29 Z");
  return pts.join(" ");
}

export function FlowLogo({
  size = "md",
  showTagline = false,
  variant = "light",
  className = "",
  triggerKey = 0,
  continuousGear = false,
  litNodesCount = 0,
  spinning = false,
  confirmed = false,
  hideWordmark = false,
}: FlowLogoProps) {
  const prefersReduced = useReducedMotion();
  const rawClipId = useId();
  const clipId = `flow-gear-clip-${rawClipId.replace(/:/g, "")}`;
  const gearTeethPath = useMemo(() => buildGearTeethPath(), []);

  const rootRef = useRef<HTMLSpanElement>(null);
  const gearGroupRef = useRef<SVGGElement>(null);
  const angleRef = useRef(0);
  const playingRef = useRef(false);

  const [inView, setInView] = useState(true);
  const [pulseSeq, setPulseSeq] = useState(0);
  const [isPulsing, setIsPulsing] = useState(false);
  const pulseTimerRef = useRef<number | null>(null);

  // Pause continuous animations cleanly when off screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const fireCircuitPulse = () => {
    setPulseSeq((s) => s + 1);
    setIsPulsing(true);
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    pulseTimerRef.current = window.setTimeout(() => {
      setIsPulsing(false);
    }, 1180);
  };

  // Mode A: Navbar one-shot hover/focus/tap turn -> eases to a stop on an exact tooth position (multiple of 45deg)
  useEffect(() => {
    if (continuousGear || spinning || triggerKey <= 0 || prefersReduced) return;
    if (playingRef.current) return;

    playingRef.current = true;
    fireCircuitPulse();

    const startAngle = angleRef.current;
    const targetAngle = startAngle + TOOTH_STEP_DEG * 2; // 90deg = 2 teeth, lands cleanly on tooth
    const durationMs = 780;
    const startTime = performance.now();
    let rafId = 0;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const current = startAngle + (targetAngle - startAngle) * easeOutCubic(progress);
      angleRef.current = current;

      if (gearGroupRef.current) {
        gearGroupRef.current.setAttribute(
          "transform",
          `rotate(${(current % 360).toFixed(3)} 50 50)`
        );
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        angleRef.current = targetAngle % 360;
        if (gearGroupRef.current) {
          gearGroupRef.current.setAttribute(
            "transform",
            `rotate(${angleRef.current.toFixed(3)} 50 50)`
          );
        }
        playingRef.current = false;
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      playingRef.current = false;
    };
  }, [triggerKey, continuousGear, spinning, prefersReduced]);

  // Mode B: Continuous linear rotation for large logos (1 tooth = 45deg every 1.5s => 30deg/s) or fast submit spin
  useEffect(() => {
    if (prefersReduced || !inView || (!continuousGear && !spinning)) return;

    const degPerSec = spinning ? 210 : TOOTH_STEP_DEG / 1.5; // 30deg/s = 1 tooth every 1.5s
    let lastTime = performance.now();
    let lastToothIndex = Math.floor(angleRef.current / TOOTH_STEP_DEG);
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      angleRef.current = (angleRef.current + degPerSec * dt) % 360;
      if (gearGroupRef.current) {
        gearGroupRef.current.setAttribute(
          "transform",
          `rotate(${angleRef.current.toFixed(3)} 50 50)`
        );
      }

      // Every time the gear passes a tooth on large logos, send a powering pulse outward
      const currentToothIndex = Math.floor(angleRef.current / TOOTH_STEP_DEG);
      if (currentToothIndex !== lastToothIndex && !spinning) {
        lastToothIndex = currentToothIndex;
        fireCircuitPulse();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [continuousGear, spinning, inView, prefersReduced]);

  const iconDimensions =
    size === "sm" ? 32 : size === "lg" ? 64 : 44;
  const wordmarkClass =
    size === "sm"
      ? "text-[17px]"
      : size === "lg"
      ? "text-[26px]"
      : "text-[20px]";

  const isDark = variant === "dark";
  const primaryWordColor = isDark ? "text-white" : "text-[#17221C]";
  const taglineColor = isDark ? "text-[#B9E8D1]" : "text-[#65736B]";
  const gearFill = isDark ? "#B9E8D1" : "#17221C";
  const chipFill = isDark ? "#FFFFFF" : "#17221C";
  const chipHoleFill = isDark ? "#17221C" : "#FFFFFF";
  const accentStroke = "#159B68";
  const secondaryStroke = isDark ? "#B9E8D1" : "#159B68";
  const nodeBgFill = isDark ? "#101713" : "#FFFFFF";

  return (
    <span
      ref={rootRef}
      className={`relative inline-flex items-center gap-2.5 select-none ${className}`}
    >
      <span className="relative inline-flex shrink-0">
        <svg
          width={iconDimensions}
          height={iconDimensions}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <defs>
            {/* Fixed left-half clip path (never rotates) */}
            <clipPath id={clipId}>
              <rect x="0" y="0" width="50" height="100" />
            </clipPath>
          </defs>

          {/* Outer orbital framing arcs (static) */}
          <path
            d="M54 12.5 A38 38 0 0 1 85.5 63.5"
            stroke={accentStroke}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path
            d="M21 75 A38 38 0 0 0 50 88.5"
            stroke={accentStroke}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Fixed Left-Half Clip Group: only the gear teeth rotate inside on exact axis (50, 50) */}
          <g clipPath={`url(#${clipId})`}>
            {/* Rotating gear teeth locked to exact center (50, 50) */}
            <g ref={gearGroupRef} transform="rotate(0 50 50)">
              <path d={gearTeethPath} fill={gearFill} fillRule="evenodd" />
            </g>

            {/* Fixed inner gear housing & concentric groove (matches original logo at rest) */}
            <path
              d="M50 21 A29 29 0 0 0 50 79 L50 71 A21 21 0 0 1 50 29 Z"
              fill={gearFill}
            />
            <path
              d="M50 24.5 A25.5 25.5 0 0 0 50 75.5"
              stroke={accentStroke}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>

          {/* Central core stays completely still — axis (50, 50) is the circular cutout center */}
          <rect x="37.5" y="37.5" width="25" height="25" rx="6" fill={chipFill} />
          <circle cx="50" cy="50" r="6" fill={chipHoleFill} />

          {/* 4 right-side circuit traces: pulse outward & light end nodes gold #E3B04B one by one */}
          {TRACE_PATHS.map((trace, idx) => {
            const baseStroke = idx % 2 === 0 ? secondaryStroke : accentStroke;
            const isNodeLit = idx < litNodesCount;

            return (
              <g key={trace.d}>
                <path
                  d={trace.d}
                  stroke={isNodeLit ? "#E3B04B" : baseStroke}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {isPulsing && !prefersReduced && (
                  <motion.path
                    key={`pulse-${pulseSeq}-${idx}`}
                    d={trace.d}
                    stroke="#E3B04B"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 1 }}
                    animate={{ pathLength: 1, opacity: [0.95, 1, 0] }}
                    transition={{
                      duration: 0.34,
                      delay: trace.delay,
                      ease: "easeOut",
                    }}
                  />
                )}

                <motion.circle
                  cx={trace.cx}
                  cy={trace.cy}
                  r="3.4"
                  strokeWidth="2.4"
                  animate={
                    isPulsing && !prefersReduced
                      ? {
                          stroke: [baseStroke, "#E3B04B", "#E3B04B", baseStroke],
                          fill: [nodeBgFill, "#E3B04B", "#E3B04B", nodeBgFill],
                          scale: [1, 1.25, 1],
                        }
                      : isNodeLit
                      ? {
                          stroke: "#E3B04B",
                          fill: "#E3B04B",
                          scale: 1.15,
                        }
                      : {
                          stroke: baseStroke,
                          fill: nodeBgFill,
                          scale: 1,
                        }
                  }
                  transition={
                    isPulsing && !prefersReduced
                      ? {
                          duration: 0.44,
                          delay: trace.delay + 0.14,
                          times: [0, 0.25, 0.78, 1],
                        }
                      : { duration: 0.22 }
                  }
                />
              </g>
            );
          })}
        </svg>

        {confirmed && (
          <motion.span
            initial={prefersReduced ? { opacity: 1 } : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#159B68] text-white ring-2 ring-white shadow-sm"
          >
            <Check className="h-3 w-3 stroke-[3]" />
          </motion.span>
        )}
      </span>

      {!hideWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-heading font-bold tracking-[-0.03em] ${wordmarkClass} ${primaryWordColor}`}
          >
            FLOW <span className="text-[#159B68]">AI</span>
          </span>
          {showTagline && (
            <span
              className={`mt-1 text-[10.5px] font-medium tracking-[0.06em] uppercase ${taglineColor}`}
            >
              Build Less. Scale Smarter.
            </span>
          )}
        </span>
      )}
    </span>
  );
}

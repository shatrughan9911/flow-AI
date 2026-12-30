"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

interface SectionWatermarkProps {
  word: string;
  variant?: "light" | "dark";
  align?: "top" | "center" | "bottom";
  direction?: "left" | "right";
}

/**
 * Shared architectural watermark: 2px emerald outline at 28% opacity with a soft fill
 * and slow scroll-linked horizontal drift. Placed in a dedicated non-overlapping band so it
 * never crosses section headings.
 */
export function SectionWatermark({
  word,
  variant = "light",
  align = "top",
  direction = "left",
}: SectionWatermarkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const range: [number, number] =
    direction === "left" ? [40, -40] : [-40, 40];
  const x = useTransform(scrollYProgress, [0, 1], range);

  const strokeColor = "rgba(21, 155, 104, 0.28)";
  const fillColor =
    variant === "dark"
      ? "rgba(21, 155, 104, 0.08)"
      : "rgba(21, 155, 104, 0.05)";

  const alignClass =
    align === "center"
      ? "top-1/2 -translate-y-1/2"
      : align === "bottom"
      ? "bottom-3 sm:bottom-5"
      : "top-4 sm:top-6";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 ${alignClass} z-0 flex justify-center overflow-hidden select-none`}
    >
      <motion.span
        style={{
          x: prefersReduced ? 0 : x,
          WebkitTextStroke: `2px ${strokeColor}`,
          color: fillColor,
        }}
        className="font-heading block text-[2.9rem] leading-[0.9] font-bold tracking-[-0.04em] whitespace-nowrap uppercase sm:text-[4.85rem] lg:text-[6.25rem]"
      >
        {word}
      </motion.span>
    </div>
  );
}

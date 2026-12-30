"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface CircuitConnectorProps {
  variant?: "light" | "dark";
}

export function CircuitConnector({ variant = "light" }: CircuitConnectorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const lineColor = variant === "dark" ? "#26382E" : "#DCE5DF";
  const nodeFill = variant === "dark" ? "#101713" : "#FFFFFF";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none relative mx-auto flex h-12 max-w-7xl items-center justify-center overflow-hidden px-4"
    >
      <svg
        viewBox="0 0 800 48"
        fill="none"
        className="h-12 w-full max-w-3xl"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M40 24 H340 L360 12 H440 L460 24 H760"
          stroke={lineColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="340"
          cy="24"
          r="3"
          fill={nodeFill}
          stroke="#159B68"
          strokeWidth="1.5"
        />
        <circle
          cx="460"
          cy="24"
          r="3"
          fill={nodeFill}
          stroke="#159B68"
          strokeWidth="1.5"
        />
        {inView && !prefersReduced && (
          <circle r="3.5" fill="#159B68">
            <animateMotion
              dur="3.2s"
              repeatCount="indefinite"
              path="M40 24 H340 L360 12 H440 L460 24 H760"
            />
          </circle>
        )}
      </svg>
    </div>
  );
}

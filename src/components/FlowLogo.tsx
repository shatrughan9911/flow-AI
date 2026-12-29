import React from "react";

interface FlowLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  variant?: "light" | "dark";
  className?: string;
}

export function FlowLogo({
  size = "md",
  showTagline = false,
  variant = "light",
  className = "",
}: FlowLogoProps) {
  const iconDimensions =
    size === "sm" ? 32 : size === "lg" ? 48 : 38;
  const wordmarkClass =
    size === "sm"
      ? "text-[17px]"
      : size === "lg"
      ? "text-[24px]"
      : "text-[20px]";

  const isDark = variant === "dark";
  const primaryWordColor = isDark ? "text-white" : "text-[#17221C]";
  const taglineColor = isDark ? "text-[#B9E8D1]" : "text-[#65736B]";
  const gearFill = isDark ? "#B9E8D1" : "#17221C";
  const chipFill = isDark ? "#FFFFFF" : "#17221C";
  const chipHoleFill = isDark ? "#17221C" : "#FFFFFF";
  const accentStroke = "#159B68";
  const secondaryStroke = isDark ? "#B9E8D1" : "#159B68";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Faithful vector adaptation of the FLOW AI split gear + microchip + 4-node circuit emblem */}
      <svg
        width={iconDimensions}
        height={iconDimensions}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer orbital framing arc */}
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

        {/* Left half mechanical gear */}
        <path
          d="M50 13 L44.5 13 L43.5 20.8 A29.5 29.5 0 0 0 36 23.4 L29.8 18.2 L24 23 L28.4 30.2 A29.5 29.5 0 0 0 23 37.8 L15.2 35.8 L13.2 43.2 L20.8 46.4 A29.5 29.5 0 0 0 20.8 53.6 L13.2 56.8 L15.2 64.2 L23 62.2 A29.5 29.5 0 0 0 28.4 69.8 L24 77 L29.8 81.8 L36 76.6 A29.5 29.5 0 0 0 43.5 79.2 L44.5 87 L50 87 L50 71 A21 21 0 0 1 50 29 Z"
          fill={gearFill}
        />

        {/* Inner concentric gear groove arc */}
        <path
          d="M50 24.5 A25.5 25.5 0 0 0 50 75.5"
          stroke={accentStroke}
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Central rounded-square node with circular core */}
        <rect x="37.5" y="37.5" width="25" height="25" rx="6" fill={chipFill} />
        <circle cx="50" cy="50" r="6" fill={chipHoleFill} />

        {/* 4 right-side branching circuit traces and hollow nodes */}
        <path
          d="M62.5 42 H69 L77.5 33.5"
          stroke={secondaryStroke}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="80"
          cy="31"
          r="3.3"
          stroke={secondaryStroke}
          strokeWidth="2.4"
          fill={isDark ? "#17221C" : "#FFFFFF"}
        />

        <path
          d="M62.5 47.5 H83"
          stroke={accentStroke}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle
          cx="86.5"
          cy="47.5"
          r="3.3"
          stroke={accentStroke}
          strokeWidth="2.4"
          fill={isDark ? "#17221C" : "#FFFFFF"}
        />

        <path
          d="M62.5 53 H69.5 L75.5 59 H80.5"
          stroke={secondaryStroke}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="84"
          cy="59"
          r="3.3"
          stroke={secondaryStroke}
          strokeWidth="2.4"
          fill={isDark ? "#17221C" : "#FFFFFF"}
        />

        <path
          d="M62.5 58 H67.5 L75 65.5"
          stroke={accentStroke}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="77.5"
          cy="68"
          r="3.3"
          stroke={accentStroke}
          strokeWidth="2.4"
          fill={isDark ? "#17221C" : "#FFFFFF"}
        />
      </svg>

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
    </span>
  );
}

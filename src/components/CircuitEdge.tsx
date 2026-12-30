"use client";

import React from "react";
import { BaseEdge, getSmoothStepPath, type EdgeProps } from "@xyflow/react";

export function CircuitEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
}: EdgeProps) {
  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 14,
  });

  const isActive = Boolean((data as { active?: boolean } | undefined)?.active);
  const reduced = Boolean((data as { reducedMotion?: boolean } | undefined)?.reducedMotion);

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: isActive ? "#159B68" : selected ? "#159B68" : "#C9D8CF",
          strokeWidth: isActive ? 2.6 : 1.8,
          filter: isActive ? "drop-shadow(0 0 6px rgba(21,155,104,0.55))" : "none",
          transition: "stroke 200ms ease, stroke-width 200ms ease",
        }}
      />
      {isActive && !reduced && (
        <circle r="4.5" fill="#159B68">
          <animateMotion dur="0.75s" repeatCount="indefinite" path={edgePath} />
        </circle>
      )}
    </>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Play } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

const WorkflowPlaygroundCanvas = dynamic(
  () => import("./WorkflowPlaygroundCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[440px] items-center justify-center rounded-[2rem] border border-[#E7ECE9] bg-[#F5F8F6] text-[14px] font-medium text-[#65736B]">
        Loading interactive workflow playground...
      </div>
    ),
  }
);

interface WorkflowPlaygroundSectionProps {
  onBuildForMe: (summary: string, suggestedService: string) => void;
}

export function WorkflowPlaygroundSection({
  onBuildForMe,
}: WorkflowPlaygroundSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="playground"
      aria-labelledby="playground-heading"
      className="border-y border-[#E7ECE9] bg-[#F5F8F6]/65 py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B9E8D1] bg-white px-3.5 py-1">
                <Play className="h-3 w-3 fill-[#159B68] text-[#159B68]" />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#17221C] uppercase">
                  Demo Simulation
                </span>
              </div>
              <h2
                id="playground-heading"
                className="font-heading mt-3 text-[1.9rem] leading-[1.12] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.45rem]"
              >
                Build Your Own Workflow
              </h2>
            </div>

            <p className="max-w-md text-[14.5px] leading-relaxed text-[#65736B]">
              Demo simulation: drag or tap blocks, connect steps, and watch
              emerald pulses run.
            </p>
          </div>
        </Reveal>

        <div className="mt-8">
          <WorkflowPlaygroundCanvas
            inView={inView}
            onBuildForMe={onBuildForMe}
          />
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS } from "@/data/flowData";
import { Reveal } from "./MotionPrimitives";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 55%"],
  });

  // Scrolltide-style scroll-scrubbed circuit spine fill
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="border-t border-[#E7ECE9] bg-[#F5F8F6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B9E8D1] bg-white px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#17221C] uppercase">
                  Our Work Process
                </span>
              </div>
              <h2
                id="process-heading"
                className="font-heading mt-4 text-[2rem] leading-[1.13] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.6rem]"
              >
                From Manual Processes to Intelligent Workflows.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#65736B]">
              Five structured engineering stages—scrubbed dynamically as you
              scroll and inspectable at each node.
            </p>
          </div>
        </Reveal>

        {/* Scroll-Driven 3D Connected Timeline */}
        <div className="relative mt-14">
          {/* Desktop Scroll-Scrubbed Circuit Spine */}
          <div
            aria-hidden="true"
            className="absolute top-10 right-12 left-12 hidden h-[3px] overflow-hidden rounded-full bg-[#DCE5DF] lg:block"
          >
            <motion.div
              style={{
                scaleX: prefersReduced ? 1 : lineScale,
              }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#159B68] via-[#159B68] to-[#B9E8D1]"
            />
          </div>

          <div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
            style={{ perspective: 1100 }}
          >
            {PROCESS_STEPS.map((step, index) => {
              const isSelected = index === activeIndex;
              return (
                <motion.button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isSelected}
                  whileHover={prefersReduced ? {} : { y: -4, rotateX: 2 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className={`group relative flex flex-col rounded-3xl border p-5 text-left transition-all duration-250 ${
                    isSelected
                      ? "border-[#159B68] bg-white shadow-[0_22px_44px_-22px_rgba(21,155,104,0.42)]"
                      : "border-[#E7ECE9] bg-white/80 hover:border-[#159B68]/45 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border text-[13px] font-bold transition-all ${
                        isSelected
                          ? "border-[#159B68] bg-[#159B68] text-white shadow-[0_8px_18px_-6px_rgba(21,155,104,0.55)]"
                          : "border-[#E7ECE9] bg-[#F5F8F6] text-[#17221C] group-hover:border-[#159B68]/50"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? "bg-[#159B68]" : "bg-[#E7ECE9]"
                      }`}
                    />
                  </div>

                  <h3 className="font-heading mt-5 text-[18px] font-bold text-[#17221C]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] font-semibold text-[#159B68]">
                    {step.subtitle}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#65736B]">
                    {step.description}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Focused Stage Deliverable Panel */}
          <motion.div
            key={activeStep.number}
            initial={prefersReduced ? {} : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E7ECE9] bg-white p-5 shadow-[0_14px_32px_-20px_rgba(23,34,28,0.1)] sm:flex-row sm:items-center sm:px-7 sm:py-5"
          >
            <div className="flex items-start gap-3.5 sm:items-center">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B9E8D1]/50 text-[#159B68]">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11.5px] font-semibold tracking-wider text-[#65736B] uppercase">
                  Stage {activeStep.number} Deliverable — {activeStep.title}
                </p>
                <p className="font-heading mt-0.5 text-[15.5px] font-semibold text-[#17221C]">
                  {activeStep.output}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {PROCESS_STEPS.map((s, idx) => (
                <button
                  key={s.number}
                  type="button"
                  aria-label={`Jump to step ${s.number}: ${s.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-7 bg-[#159B68]"
                      : "w-2 bg-[#DCE5DF] hover:bg-[#159B68]/45"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

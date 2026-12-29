"use client";

import React from "react";
import { Cpu } from "lucide-react";
import { TECH_STACK } from "@/data/flowData";
import { Reveal } from "./MotionPrimitives";

export function TechStackSection() {
  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="border-t border-[#E7ECE9] bg-[#F5F8F6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B9E8D1] bg-white px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#17221C] uppercase">
                  Technology &amp; Tools
                </span>
              </div>
              <h2
                id="tech-stack-heading"
                className="font-heading mt-4 text-[1.95rem] leading-[1.15] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.5rem]"
              >
                Modern Platforms Selected for Reliability.
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-relaxed text-[#65736B]">
              We select the right stack per engagement—pairing custom web
              engineering, workflow orchestrators, and AI APIs to fit your
              infrastructure.
            </p>
          </div>
        </Reveal>

        {/* Layered Horizontal Architecture Stack */}
        <div className="mt-12 space-y-4">
          {TECH_STACK.map((group, idx) => (
            <Reveal key={group.category} delay={0.06 * idx}>
              <div className="grid items-center gap-6 rounded-3xl border border-[#E7ECE9] bg-white p-6 transition-colors hover:border-[#159B68]/40 sm:p-7 lg:grid-cols-12">
                <div className="flex items-center gap-4 lg:col-span-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#17221C] text-[#B9E8D1]">
                    <Cpu className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-[#159B68] uppercase">
                      Layer 0{idx + 1}
                    </span>
                    <h3 className="font-heading text-[16px] font-bold text-[#17221C]">
                      {group.category}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 lg:col-span-8">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-2xl border border-[#E7ECE9] bg-[#F5F8F6]/75 px-4 py-2.5 transition-all hover:border-[#159B68]/45 hover:bg-white hover:shadow-sm"
                    >
                      <p className="font-heading text-[13.5px] font-semibold text-[#17221C]">
                        {tech.name}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-[#65736B]">
                        {tech.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { WHY_CHOOSE_BENEFITS } from "@/data/flowData";
import { Reveal } from "./MotionPrimitives";

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="border-t border-[#E7ECE9] bg-[#FFFFFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#159B68] uppercase">
                  Why Choose FLOW AI
                </p>
                <h2
                  id="why-choose-heading"
                  className="font-heading mt-3 text-[2rem] leading-[1.14] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.6rem]"
                >
                  More Than Technology. Better Ways of Working.
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.7] text-[#65736B]">
                  Great digital transformation isn&apos;t measured by how many
                  tools you adopt—it&apos;s measured by how calmly and reliably
                  your team operates every day.
                </p>

                <div className="mt-8 rounded-2xl border border-[#E7ECE9] bg-[#F5F8F6] p-6">
                  <p className="font-heading text-[14px] font-semibold text-[#17221C]">
                    Designed for long-term clarity
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#65736B]">
                    We build clean, documented systems that your team can
                    understand, trust, and expand—without vendor lock-in or
                    unnecessary operational complexity.
                  </p>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#159B68] transition-colors hover:text-[#118257]"
                  >
                    <span>Discuss your operational goals</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Editorial Numbered Rows Right Column */}
          <div className="divide-y divide-[#E7ECE9] border-y border-[#E7ECE9] lg:col-span-7">
            {WHY_CHOOSE_BENEFITS.map((benefit, index) => (
              <Reveal key={benefit.number} delay={0.05 * index}>
                <div className="group grid gap-3 py-7 transition-colors sm:grid-cols-12 sm:items-start sm:gap-6 sm:px-3">
                  <div className="flex items-center gap-3 sm:col-span-2">
                    <span className="font-heading text-[13px] font-bold tracking-[0.1em] text-[#159B68]">
                      {benefit.number}
                    </span>
                    <span className="hidden h-px flex-1 bg-[#E7ECE9] transition-colors group-hover:bg-[#159B68]/45 sm:block" />
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-heading text-[18.5px] font-bold text-[#17221C] transition-colors group-hover:text-[#159B68]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.68] text-[#65736B]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

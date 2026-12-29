"use client";

import React from "react";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Calculator,
  GraduationCap,
  Home,
  Rocket,
  ShoppingBag,
} from "lucide-react";
import { INDUSTRIES_DATA } from "@/data/flowData";
import { Reveal } from "./MotionPrimitives";

const INDUSTRY_ICONS = {
  Building2,
  Rocket,
  ShoppingBag,
  GraduationCap,
  Calculator,
  Home,
  Briefcase,
};

const BENTO_LAYOUT_META: Record<
  string,
  { span: string; featured?: boolean; surface: string }
> = {
  "corporate-offices": {
    span: "lg:col-span-5",
    featured: true,
    surface:
      "border-[#24392E] bg-gradient-to-br from-[#17221C] via-[#14271E] to-[#0E1B14] text-white",
  },
  "startups-smes": {
    span: "lg:col-span-7",
    surface:
      "border-[#B9E8D1] bg-gradient-to-br from-[#F5F8F6] via-white to-[#B9E8D1]/25 text-[#17221C]",
  },
  "retail-businesses": {
    span: "lg:col-span-4",
    surface: "border-[#E7ECE9] bg-white text-[#17221C]",
  },
  "educational-institutions": {
    span: "lg:col-span-4",
    surface: "border-[#E7ECE9] bg-[#F5F8F6]/70 text-[#17221C]",
  },
  "accounting-firms": {
    span: "lg:col-span-4",
    surface: "border-[#E7ECE9] bg-white text-[#17221C]",
  },
  "real-estate": {
    span: "lg:col-span-6",
    surface: "border-[#E7ECE9] bg-[#F5F8F6]/70 text-[#17221C]",
  },
  "professional-services": {
    span: "lg:col-span-6",
    surface: "border-[#E7ECE9] bg-white text-[#17221C]",
  },
};

export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="border-t border-[#E7ECE9] bg-[#FFFFFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B9E8D1] bg-[#B9E8D1]/25 px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#17221C] uppercase">
                  Industries We Serve
                </span>
              </div>
              <h2
                id="industries-heading"
                className="font-heading mt-4 text-[2rem] leading-[1.13] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.6rem]"
              >
                Technology Solutions for Every Business.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#65736B]">
              Tailored automation and software architectures engineered for the
              distinct workflows of each industry.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric 12-Column Bento Mosaic */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {INDUSTRIES_DATA.map((industry, index) => {
            const Icon = INDUSTRY_ICONS[industry.iconName];
            const meta = BENTO_LAYOUT_META[industry.id] ?? {
              span: "lg:col-span-4",
              surface: "border-[#E7ECE9] bg-white text-[#17221C]",
            };
            const isDark = Boolean(meta.featured);

            return (
              <Reveal
                key={industry.id}
                delay={0.04 * index}
                className={meta.span}
              >
                <div
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-22px_rgba(23,34,28,0.16)] sm:p-7 ${meta.surface}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
                          isDark
                            ? "bg-[#159B68]/25 text-[#B9E8D1] ring-1 ring-[#B9E8D1]/30"
                            : "border border-[#E7ECE9] bg-[#F5F8F6] text-[#159B68] group-hover:border-[#159B68] group-hover:bg-[#159B68] group-hover:text-white"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <a
                        href="#contact"
                        aria-label={`Discuss solutions for ${industry.name}`}
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                          isDark
                            ? "bg-white/10 text-[#B9E8D1] hover:bg-[#159B68] hover:text-white"
                            : "bg-[#F5F8F6] text-[#65736B] group-hover:bg-[#B9E8D1]/50 group-hover:text-[#159B68]"
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>

                    <h3
                      className={`font-heading mt-6 text-[18px] font-bold ${
                        isDark ? "text-white" : "text-[#17221C]"
                      }`}
                    >
                      {industry.name}
                    </h3>
                    <p
                      className={`mt-2.5 text-[14px] leading-relaxed ${
                        isDark ? "text-[#E7ECE9]/80" : "text-[#65736B]"
                      }`}
                    >
                      {industry.focus}
                    </p>
                  </div>

                  {isDark && (
                    <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-[12px] font-medium text-[#B9E8D1]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
                      <span>Enterprise &amp; multi-team workflow orchestration</span>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

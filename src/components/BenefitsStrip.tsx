"use client";

import React from "react";
import { Rocket, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

const BENEFITS_ITEMS = [
  {
    icon: Zap,
    title: "Save Time",
    subtitle: "Automate repetitive tasks",
  },
  {
    icon: TrendingUp,
    title: "Boost Productivity",
    subtitle: "Get more done, faster",
  },
  {
    icon: ShieldCheck,
    title: "Reduce Errors",
    subtitle: "Ensure accuracy & consistency",
  },
  {
    icon: Rocket,
    title: "Scale Smarter",
    subtitle: "Grow with technology",
  },
];

export function BenefitsStrip() {
  return (
    <section
      aria-label="Key Business Benefits"
      className="relative z-10 bg-[#FFFFFF] py-3 sm:py-5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 divide-y divide-[#E7ECE9] rounded-3xl border border-[#E7ECE9] bg-white/95 shadow-[0_22px_50px_-24px_rgba(23,34,28,0.12)] backdrop-blur-md sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {BENEFITS_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`group flex items-center gap-4 px-6 py-5 transition-colors hover:bg-[#F5F8F6]/70 ${
                    idx < 2 ? "sm:border-b sm:border-[#E7ECE9] lg:border-b-0" : ""
                  } ${idx % 2 === 0 ? "sm:border-r sm:border-[#E7ECE9] lg:border-r-0" : ""}`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#B9E8D1]/40 text-[#159B68] transition-colors duration-200 group-hover:bg-[#159B68] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-heading text-[15.5px] font-bold text-[#17221C]">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[#65736B]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

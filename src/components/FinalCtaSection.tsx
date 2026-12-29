"use client";

import React from "react";
import { ArrowRight, Mail } from "lucide-react";
import { MagneticWrapper, Reveal } from "./MotionPrimitives";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[#FFFFFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#159B68]/25 bg-[#17221C] px-6 py-14 text-white shadow-[0_32px_64px_-24px_rgba(23,34,28,0.35)] sm:px-12 sm:py-20 lg:px-16">
            {/* Subtle architectural emerald accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#159B68]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#B9E8D1]/15 blur-3xl"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 800 320"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
              preserveAspectRatio="xMidYMid slice"
            >
              <path
                d="M-20 70 H210 L260 120 H480"
                stroke="#B9E8D1"
                strokeWidth="1.2"
              />
              <path
                d="M420 260 H610 L655 215 H840"
                stroke="#159B68"
                strokeWidth="1.4"
              />
              <circle cx="480" cy="120" r="4" fill="#B9E8D1" />
              <circle cx="420" cy="260" r="4" fill="#159B68" />
            </svg>

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#159B68]/40 bg-[#159B68]/15 px-4 py-1.5 text-[11.5px] font-semibold tracking-[0.14em] text-[#B9E8D1] uppercase">
                Build Less. Scale Smarter.
              </span>

              <h2
                id="final-cta-heading"
                className="font-heading mt-6 text-[2rem] leading-[1.12] font-bold tracking-[-0.03em] text-white sm:text-[2.85rem]"
              >
                Ready to Make Your Business Work Smarter?
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#E7ECE9]/80 sm:text-[17.5px]">
                Let&apos;s identify opportunities to simplify your operations
                and build intelligent solutions for your business.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <MagneticWrapper>
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#159B68] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(21,155,104,0.6)] transition-all duration-200 hover:bg-[#19B177]"
                  >
                    <span>Start Your Project</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper strength={0.16}>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-[#B9E8D1]/60 hover:bg-white/15"
                  >
                    <Mail className="h-4 w-4 text-[#B9E8D1]" />
                    <span>Contact FLOW AI</span>
                  </a>
                </MagneticWrapper>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

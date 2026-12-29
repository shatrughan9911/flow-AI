"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/flowData";
import { Reveal } from "./MotionPrimitives";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E7ECE9] bg-[#F5F8F6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#B9E8D1] bg-white px-3.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#17221C] uppercase">
                    Frequently Asked Questions
                  </span>
                </div>
                <h2
                  id="faq-heading"
                  className="font-heading mt-4 text-[2rem] leading-[1.14] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.45rem]"
                >
                  Clear Answers Before You Start.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#65736B]">
                  Everything you need to know about how FLOW AI designs, builds,
                  and supports automation and custom software systems.
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-[#159B68] transition-colors hover:text-[#118257]"
                >
                  <span>Have a specific workflow question?</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Reveal>
            </div>
          </div>

          {/* Right Accessible Accordion */}
          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <Reveal key={item.question} delay={0.03 * idx}>
                  <div
                    className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                      isOpen
                        ? "border-[#159B68]/45 bg-white shadow-[0_14px_32px_-20px_rgba(23,34,28,0.12)]"
                        : "border-[#E7ECE9] bg-white/85 hover:border-[#159B68]/30 hover:bg-white"
                    }`}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <span className="font-heading text-[16px] font-semibold text-[#17221C] sm:text-[17px]">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? "border-[#159B68] bg-[#159B68] text-white"
                              : "border-[#E7ECE9] bg-[#F5F8F6] text-[#17221C]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            prefersReduced
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            prefersReduced
                              ? { opacity: 1 }
                              : { height: "auto", opacity: 1 }
                          }
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.25,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#E7ECE9] px-6 py-4 text-[14.5px] leading-[1.7] text-[#65736B]">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

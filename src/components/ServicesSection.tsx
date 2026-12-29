"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Maximize2,
  ReceiptText,
  Share2,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { SERVICES_DATA, type ServiceItem } from "@/data/flowData";
import { CursorGlowSection, Reveal } from "./MotionPrimitives";

const ICON_MAP = {
  Workflow,
  BrainCircuit,
  Code2,
  Users,
  ReceiptText,
  Share2,
};

interface ServicesSectionProps {
  onSelectServiceForEnquiry: (serviceTitle: string) => void;
}

export function ServicesSection({
  onSelectServiceForEnquiry,
}: ServicesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(SERVICES_DATA[0].id);
  const [activeModalService, setActiveModalService] =
    useState<ServiceItem | null>(null);
  const prefersReduced = useReducedMotion();

  const activeService =
    SERVICES_DATA.find((s) => s.id === selectedId) ?? SERVICES_DATA[0];
  const ActiveIcon = ICON_MAP[activeService.iconName];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalService(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleRequestSolution = (service: ServiceItem) => {
    setActiveModalService(null);
    onSelectServiceForEnquiry(service.shortTitle);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <CursorGlowSection
      id="services"
      className="border-t border-[#E7ECE9] bg-[#F5F8F6] py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B9E8D1] bg-white px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#159B68]" />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#17221C] uppercase">
                  Core Capabilities
                </span>
              </div>
              <h2 className="font-heading mt-4 text-[2rem] leading-[1.13] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.65rem]">
                Solutions Designed Around Your Business.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#65736B]">
              Select any capability pillar below to inspect its workflow scope,
              deliverables, and how it fits into your operations.
            </p>
          </div>
        </Reveal>

        {/* Master-Detail Split Workbench Layout */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Rail: Interactive Service Selector */}
          <div
            role="tablist"
            aria-label="Service Pillars"
            className="min-w-0 space-y-2.5 lg:col-span-5"
          >
            {SERVICES_DATA.map((service) => {
              const Icon = ICON_MAP[service.iconName];
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(service.id)}
                  className={`group relative flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#159B68] bg-white shadow-[0_16px_36px_-20px_rgba(21,155,104,0.35)]"
                      : "border-[#E7ECE9] bg-white/65 hover:border-[#159B68]/40 hover:bg-white"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? "bg-[#159B68] text-white"
                        : "bg-[#F5F8F6] text-[#17221C] group-hover:bg-[#B9E8D1]/45 group-hover:text-[#159B68]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-[0.12em] text-[#159B68] uppercase">
                        Service {service.number}
                      </span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                          isSelected
                            ? "translate-x-0 text-[#159B68]"
                            : "-translate-x-1 text-[#65736B] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                      />
                    </div>
                    <p className="font-heading mt-0.5 text-[15px] leading-snug font-bold text-[#17221C]">
                      {service.shortTitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Architectural Detail Canvas */}
          <div className="min-w-0 lg:col-span-7" style={{ perspective: 1100 }}>
            <AnimatePresence mode="wait">
              <motion.article
                key={activeService.id}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 14, rotateX: 3 }
                }
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: -10, rotateX: -2 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[2rem] border border-[#E7ECE9] bg-white p-6 shadow-[0_26px_60px_-26px_rgba(23,34,28,0.14)] sm:p-9"
              >
                {/* Top Mint Gradient Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#B9E8D1]/35 blur-3xl"
                />

                <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-[#E7ECE9] pb-6">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#17221C] text-[#B9E8D1]">
                      <ActiveIcon className="h-5.5 w-5.5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.14em] text-[#159B68] uppercase">
                        Service {activeService.number} — {activeService.title}
                      </p>
                      <h3 className="font-heading mt-0.5 text-[1.35rem] font-bold text-[#17221C] sm:text-[1.65rem]">
                        {activeService.shortTitle}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveModalService(activeService)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E7ECE9] bg-[#F5F8F6] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#17221C] transition-colors hover:border-[#159B68]/45 hover:text-[#159B68]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Explore Service</span>
                  </button>
                </div>

                <p className="relative mt-6 text-[15.5px] leading-[1.7] text-[#65736B]">
                  {activeService.description}
                </p>

                <div className="relative mt-7">
                  <p className="text-[11.5px] font-semibold tracking-[0.12em] text-[#17221C] uppercase">
                    Capabilities Included
                  </p>
                  <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                    {activeService.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-center gap-2.5 rounded-xl border border-[#E7ECE9] bg-[#F5F8F6]/70 px-4 py-3 text-[13.5px] font-medium text-[#17221C]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#159B68]" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mt-6 rounded-2xl border border-[#B9E8D1] bg-[#F5F8F6] p-4">
                  <p className="text-[13px] leading-relaxed text-[#17221C]">
                    <span className="font-semibold text-[#159B68]">
                      Operational Fit:{" "}
                    </span>
                    {activeService.deliverableNote}
                  </p>
                </div>

                <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7ECE9] pt-6">
                  <button
                    type="button"
                    onClick={() => handleRequestSolution(activeService)}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#159B68] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(21,155,104,0.5)] transition-all hover:bg-[#118257]"
                  >
                    <span>Request This Solution</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <span className="text-[12.5px] text-[#65736B]">
                    Pre-fills our enquiry form with this service
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Interactive Service Specification Modal */}
      <AnimatePresence>
        {activeModalService && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={() => setActiveModalService(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17221C]/65 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReduced ? {} : { opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? {} : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E7ECE9] bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E7ECE9] pb-5">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#B9E8D1]/50 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#159B68] uppercase">
                    Service {activeModalService.number} —{" "}
                    {activeModalService.title}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="font-heading mt-3 text-[1.45rem] font-bold text-[#17221C] sm:text-[1.75rem]"
                  >
                    {activeModalService.shortTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalService(null)}
                  aria-label="Close service details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E7ECE9] bg-[#F5F8F6] text-[#17221C] transition-colors hover:border-[#159B68] hover:text-[#159B68]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 text-[15.5px] leading-relaxed text-[#65736B]">
                {activeModalService.description}
              </p>

              <div className="mt-6">
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#17221C] uppercase">
                  Included Capabilities
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {activeModalService.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-center gap-2.5 rounded-xl border border-[#E7ECE9] bg-[#F5F8F6]/70 px-3.5 py-2.5 text-[13.5px] font-medium text-[#17221C]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#159B68]" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#B9E8D1] bg-[#F5F8F6] p-4">
                <p className="text-[13px] leading-relaxed text-[#17221C]">
                  <span className="font-semibold text-[#159B68]">
                    Operational Fit:{" "}
                  </span>
                  {activeModalService.deliverableNote}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalService(null)}
                  className="rounded-full border border-[#E7ECE9] px-5 py-2.5 text-[14px] font-medium text-[#17221C] transition-colors hover:bg-[#F5F8F6]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestSolution(activeModalService)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#159B68] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#118257]"
                >
                  <span>Request This Solution</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CursorGlowSection>
  );
}

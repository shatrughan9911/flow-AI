"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers3 } from "lucide-react";
import { ILLUSTRATIVE_PROJECTS } from "@/data/flowData";
import { Reveal } from "./MotionPrimitives";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    ILLUSTRATIVE_PROJECTS[0].id
  );
  const prefersReduced = useReducedMotion();

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(ILLUSTRATIVE_PROJECTS.map((p) => p.category))
    );
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return ILLUSTRATIVE_PROJECTS;
    return ILLUSTRATIVE_PROJECTS.filter(
      (project) => project.category === selectedCategory
    );
  }, [selectedCategory]);

  useEffect(() => {
    if (
      filteredProjects.length > 0 &&
      !filteredProjects.some((p) => p.id === selectedProjectId)
    ) {
      setSelectedProjectId(filteredProjects[0].id);
    }
  }, [filteredProjects, selectedProjectId]);

  const activeProject =
    filteredProjects.find((p) => p.id === selectedProjectId) ??
    filteredProjects[0];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[#E7ECE9] bg-[#FFFFFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B9E8D1] bg-[#B9E8D1]/25 px-3.5 py-1">
                <Layers3 className="h-3.5 w-3.5 text-[#159B68]" />
                <span className="text-[11px] font-semibold tracking-[0.12em] text-[#17221C] uppercase">
                  Illustrative Solution Blueprints
                </span>
              </div>
              <h2
                id="projects-heading"
                className="font-heading mt-4 text-[2rem] leading-[1.13] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.6rem]"
              >
                Turning Business Challenges Into Smart Solutions.
              </h2>
            </div>

            <p className="max-w-md text-[14px] leading-relaxed text-[#65736B]">
              Illustrative concepts showing how FLOW AI structures operational
              problems into automated workflows without inventing client metrics.
            </p>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter illustrative solution examples"
          className="mt-9 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const active = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
                  active
                    ? "border-[#159B68] bg-[#159B68] text-white shadow-[0_8px_18px_-8px_rgba(21,155,104,0.55)]"
                    : "border-[#E7ECE9] bg-[#F5F8F6] text-[#17221C] hover:border-[#159B68]/45 hover:bg-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Split Blueprint Spotlight Layout */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Selector List */}
          <div className="min-w-0 space-y-2.5 lg:col-span-5">
            {filteredProjects.map((project, idx) => {
              const isSelected = activeProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`group flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all ${
                    isSelected
                      ? "border-[#159B68] bg-[#F5F8F6] shadow-[0_14px_30px_-20px_rgba(21,155,104,0.35)]"
                      : "border-[#E7ECE9] bg-white hover:border-[#159B68]/40 hover:bg-[#F5F8F6]/50"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold tracking-wider text-[#159B68] uppercase">
                        0{idx + 1} • {project.category}
                      </span>
                    </div>
                    <p className="font-heading mt-1 text-[15.5px] leading-snug font-bold text-[#17221C]">
                      {project.title}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#E7ECE9] bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#65736B] uppercase">
                    Illustrative
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Blueprint Architecture Canvas */}
          {activeProject && (
            <div className="min-w-0 lg:col-span-7" style={{ perspective: 1100 }}>
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeProject.id}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: 12, rotateX: 2.5 }
                  }
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10, rotateX: -2 }
                  }
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-[2rem] border border-[#E7ECE9] bg-[#F5F8F6]/65 p-6 shadow-[0_24px_54px_-28px_rgba(23,34,28,0.14)] sm:p-9"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7ECE9] pb-5">
                    <div>
                      <span className="text-[11.5px] font-semibold tracking-[0.12em] text-[#159B68] uppercase">
                        {activeProject.category}
                      </span>
                      <h3 className="font-heading mt-1 text-[1.4rem] font-bold text-[#17221C] sm:text-[1.7rem]">
                        {activeProject.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#B9E8D1] bg-white px-3 py-1 text-[11px] font-semibold tracking-wide text-[#159B68] uppercase">
                      Illustrative Example
                    </span>
                  </div>

                  {/* 3-Step Problem -> Solution -> Expected Benefit Architecture */}
                  <div className="mt-6 space-y-4">
                    <div className="rounded-2xl border border-[#E7ECE9] bg-white p-5">
                      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#65736B] uppercase">
                        01. Business Problem
                      </p>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#17221C]">
                        {activeProject.problem}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#B9E8D1] bg-white p-5 shadow-[0_10px_28px_-18px_rgba(21,155,104,0.28)]">
                      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#159B68] uppercase">
                        02. Proposed Solution
                      </p>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#17221C]">
                        {activeProject.solution}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#E7ECE9] bg-white p-5">
                      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#65736B] uppercase">
                        03. Expected Operational Benefit
                      </p>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#65736B]">
                        {activeProject.benefit}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7ECE9] pt-5">
                    <div className="flex flex-wrap gap-2">
                      {activeProject.stackTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#E7ECE9] bg-white px-3 py-1 text-[12px] font-medium text-[#17221C]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#159B68] transition-colors hover:text-[#118257]"
                    >
                      <span>Plan a similar system</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

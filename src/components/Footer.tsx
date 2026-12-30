"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUp, Mail, MessageCircle, Phone } from "lucide-react";
import { FlowLogo } from "./FlowLogo";
import { NAV_LINKS, SERVICES_DATA } from "@/data/flowData";

export function Footer() {
  const prefersReduced = useReducedMotion();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <footer
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#101713] text-white"
    >
      {/* Smooth gradient transition from light Contact section (#F5F8F6) into dark #101713 */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-16 w-full bg-gradient-to-b from-[#F5F8F6] via-[#18231D]/85 to-[#101713]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 lg:px-8">
        {/* Executive CTA Bar */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#18231D] p-6 sm:flex-row sm:items-center sm:px-8 sm:py-7">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9E8D1] uppercase">
              Build Less. Scale Smarter.
            </p>
            <h2 className="font-heading mt-1.5 text-[1.35rem] font-bold text-white sm:text-[1.6rem]">
              Ready to automate your core operations?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="btn-emerald-gradient group inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-white"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101713] px-5 py-3 text-[13.5px] font-semibold text-white transition-all duration-200 hover:border-[#159B68] hover:text-[#B9E8D1]"
            >
              <ArrowUp className="h-4 w-4 text-[#159B68] transition-colors group-hover:text-[#B9E8D1]" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        {/* Main 4-Column Corporate Footer Grid */}
        <div className="mt-10 grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" aria-label="FLOW AI Home">
              <FlowLogo size="lg" showTagline variant="dark" continuousGear />
            </a>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.7] text-[#A9BAB0]">
              Intelligent business automation, AI-powered workflows, and custom
              digital systems engineered to help organisations operate cleanly
              and scale smarter.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-heading text-[11.5px] font-bold tracking-[0.14em] text-white uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[13.5px] text-[#A9BAB0] transition-colors hover:text-[#B9E8D1]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-heading text-[11.5px] font-bold tracking-[0.14em] text-white uppercase">
              Core Solutions
            </p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[13.5px] text-[#A9BAB0] transition-colors hover:text-[#B9E8D1]"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-heading text-[11.5px] font-bold tracking-[0.14em] text-white uppercase">
              Connect
            </p>
            <ul className="mt-4 space-y-3 text-[13.5px] text-[#A9BAB0]">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#159B68]" />
                <span className="truncate">hello@flowai-company.placeholder</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#159B68]" />
                <span>+00 000 000 0000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#159B68]" />
                <span>WhatsApp Business (Placeholder)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Brand Signature */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 text-[13px] text-[#A9BAB0] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} FLOW AI. All rights reserved.
          </p>
          <p className="font-heading font-medium text-white">
            Build Less.{" "}
            <span className="text-[#159B68]">Scale Smarter.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

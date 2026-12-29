import React from "react";
import { FlowLogo } from "./FlowLogo";
import { NAV_LINKS, SERVICES_DATA } from "@/data/flowData";

export function Footer() {
  return (
    <footer className="border-t border-[#E7ECE9] bg-[#FFFFFF] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" aria-label="FLOW AI Home">
              <FlowLogo size="md" showTagline />
            </a>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.7] text-[#65736B]">
              Intelligent business automation, AI-powered workflows, and custom
              digital systems designed to help organisations simplify
              operations and scale smarter.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-heading text-[12px] font-bold tracking-[0.14em] text-[#17221C] uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[14px] text-[#65736B] transition-colors hover:text-[#159B68]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-heading text-[12px] font-bold tracking-[0.14em] text-[#17221C] uppercase">
              Core Solutions
            </p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[14px] text-[#65736B] transition-colors hover:text-[#159B68]"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E7ECE9] pt-7 text-[13px] text-[#65736B] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} FLOW AI. All rights reserved.
          </p>
          <p className="font-heading font-medium text-[#17221C]">
            Build Less. <span className="text-[#159B68]">Scale Smarter.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { FlowLogo } from "./FlowLogo";
import { INDUSTRIES_DATA, NAV_LINKS, SERVICES_DATA } from "@/data/flowData";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOverDark, setIsOverDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [logoTriggerKey, setLogoTriggerKey] = useState(0);
  const lastLogoSignalRef = useRef(0);
  const navRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const triggerLogoSignal = () => {
    const now = Date.now();
    if (now - lastLogoSignalRef.current < 840) return;
    lastLogoSignalRef.current = now;
    setLogoTriggerKey((k) => k + 1);
  };

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 20);

      // Detect whether the floating navbar band (y ~ 42px) sits over a dark section
      const probeY = 42;
      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-nav-theme="dark"]'
      );
      let overDark = false;
      darkSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overDark = true;
        }
      });
      setIsOverDark(overDark);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const navSurfaceClass = isOverDark
    ? "border-white/15 bg-[#101713]/82 text-white shadow-[0_16px_44px_-14px_rgba(0,0,0,0.55)] backdrop-blur-xl"
    : scrolled
    ? "border-[#E7ECE9] bg-white/88 text-[#17221C] shadow-[0_14px_40px_-14px_rgba(23,34,28,0.12)] backdrop-blur-xl"
    : "border-[#E7ECE9]/85 bg-white/78 text-[#17221C] shadow-[0_8px_28px_-12px_rgba(23,34,28,0.08)] backdrop-blur-lg";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6 sm:pt-5">
      <nav
        ref={navRef}
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border transition-all duration-300 ${
          scrolled ? "px-4 py-2 sm:px-6" : "px-4 py-2.5 sm:px-6"
        } ${navSurfaceClass}`}
      >
        {/* Left: Preserved FLOW AI Brand Mark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          onMouseEnter={triggerLogoSignal}
          onFocus={triggerLogoSignal}
          onTouchStart={triggerLogoSignal}
          className="rounded-full py-0.5 pr-2 pl-0.5 focus-visible:outline-none"
          aria-label="FLOW AI Home"
        >
          <FlowLogo
            size="sm"
            variant={isOverDark ? "dark" : "light"}
            triggerKey={logoTriggerKey}
          />
        </a>

        {/* Center: Desktop Navigation with adaptive light/dark styling */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            const hasDropdown = id === "services" || id === "industries";
            const isDropdownOpen = openDropdown === id;

            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => hasDropdown && setOpenDropdown(id)}
                onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
              >
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                    isActive
                      ? isOverDark
                        ? "text-[#B9E8D1]"
                        : "text-[#159B68]"
                      : isOverDark
                      ? "text-white/80 hover:text-white"
                      : "text-[#17221C]/80 hover:text-[#17221C]"
                  }`}
                >
                  <span>{item.label}</span>
                  {hasDropdown && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
                        isDropdownOpen
                          ? "rotate-180 text-[#159B68] opacity-100"
                          : ""
                      }`}
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        isOverDark
                          ? "bg-[#159B68]/25 ring-1 ring-[#159B68]/45"
                          : "bg-[#B9E8D1]/45"
                      }`}
                    />
                  )}
                </a>

                {/* Subtle Glass Dropdown */}
                <AnimatePresence>
                  {hasDropdown && isDropdownOpen && (
                    <motion.div
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, y: 8, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, y: 6, scale: 0.98 }
                      }
                      transition={{ duration: 0.16, ease: "easeOut" }}
                      className={`absolute top-full right-0 z-[60] mt-2.5 w-80 rounded-2xl border p-2 shadow-[0_28px_56px_-14px_rgba(23,34,28,0.22)] ${
                        isOverDark
                          ? "border-white/15 bg-[#18231D] text-white"
                          : "border-[#E7ECE9] bg-white text-[#17221C]"
                      }`}
                    >
                      <div className="px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.12em] text-[#159B68] uppercase">
                        {id === "services" ? "Core Solutions" : "Sectors Served"}
                      </div>
                      <div className="mt-1 space-y-0.5">
                        {id === "services"
                          ? SERVICES_DATA.map((service) => (
                              <a
                                key={service.id}
                                href="#services"
                                onClick={handleLinkClick}
                                className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-[12.5px] leading-snug font-medium transition-colors ${
                                  isOverDark
                                    ? "text-white/90 hover:bg-white/10 hover:text-[#B9E8D1]"
                                    : "text-[#17221C] hover:bg-[#F5F8F6] hover:text-[#159B68]"
                                }`}
                              >
                                <span>
                                  {service.shortTitle}
                                </span>
                                <span className="shrink-0 text-[10.5px] text-[#65736B]">
                                  {service.number}
                                </span>
                              </a>
                            ))
                          : INDUSTRIES_DATA.map((ind) => (
                              <a
                                key={ind.id}
                                href="#industries"
                                onClick={handleLinkClick}
                                className={`block rounded-xl px-3 py-2 text-[12.5px] font-medium transition-colors ${
                                  isOverDark
                                    ? "text-white/90 hover:bg-white/10 hover:text-[#B9E8D1]"
                                    : "text-[#17221C] hover:bg-[#F5F8F6] hover:text-[#159B68]"
                                }`}
                              >
                                {ind.name}
                              </a>
                            ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Right: Clean Emerald Gradient Get Started CTA & Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className={`btn-emerald-gradient group relative hidden items-center gap-2 rounded-full px-5.5 py-2.5 text-[13.5px] font-semibold text-white sm:inline-flex ${
              isOverDark ? "ring-1 ring-white/20" : "ring-1 ring-[#159B68]/20"
            }`}
          >
            <span>Get Started</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              isOverDark
                ? "border-white/15 bg-white/10 text-white hover:border-[#159B68]"
                : "border-[#E7ECE9] bg-white/90 text-[#17221C] hover:border-[#159B68]/45 hover:bg-[#F5F8F6]"
            }`}
          >
            <span className="sr-only">Menu</span>
            <div className="flex h-3.5 w-4.5 flex-col justify-between">
              <motion.span
                animate={
                  mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: prefersReduced ? 0 : 0.18 }}
                className={`block h-[2px] w-4.5 origin-center rounded-full ${
                  isOverDark ? "bg-white" : "bg-[#17221C]"
                }`}
              />
              <motion.span
                animate={
                  mobileOpen ? { opacity: 0, x: -5 } : { opacity: 1, x: 0 }
                }
                transition={{ duration: prefersReduced ? 0 : 0.14 }}
                className="block h-[2px] w-3 rounded-full bg-[#159B68]"
              />
              <motion.span
                animate={
                  mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: prefersReduced ? 0 : 0.18 }}
                className={`block h-[2px] w-4.5 origin-center rounded-full ${
                  isOverDark ? "bg-white" : "bg-[#17221C]"
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={
              prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }
            }
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`mx-auto mt-2.5 max-w-7xl overflow-hidden rounded-3xl border p-4 shadow-[0_24px_48px_-16px_rgba(23,34,28,0.2)] backdrop-blur-xl lg:hidden ${
              isOverDark
                ? "border-white/15 bg-[#101713]/95 text-white"
                : "border-[#E7ECE9] bg-white/95 text-[#17221C]"
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    initial={prefersReduced ? {} : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.15,
                      delay: prefersReduced ? 0 : idx * 0.02,
                    }}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors ${
                      isActive
                        ? isOverDark
                          ? "bg-[#159B68]/25 text-[#B9E8D1]"
                          : "bg-[#B9E8D1]/35 text-[#159B68]"
                        : isOverDark
                        ? "text-white/90 hover:bg-white/10"
                        : "text-[#17221C] hover:bg-[#F5F8F6]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-[#159B68]" : "bg-[#E7ECE9]/40"
                      }`}
                    />
                  </motion.a>
                );
              })}
            </div>
            <div
              className={`mt-4 border-t pt-4 ${
                isOverDark ? "border-white/10" : "border-[#E7ECE9]"
              }`}
            >
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="btn-emerald-gradient flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-semibold text-white"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

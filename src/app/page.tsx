"use client";

import React, { useState } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { MobileOpeningIntro } from "@/components/MobileOpeningIntro";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CircuitConnector } from "@/components/CircuitConnector";
import { WorkflowPlaygroundSection } from "@/components/WorkflowPlaygroundSection";
import { BenefitsStrip } from "@/components/BenefitsStrip";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedService, setSelectedService] = useState<string>("");
  const [workflowSummary, setWorkflowSummary] = useState<string>("");

  const handleBuildWorkflowForMe = (
    summary: string,
    suggestedService: string
  ) => {
    setWorkflowSummary(summary);
    setSelectedService(suggestedService);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#FFFFFF] text-[#17221C]">
        <MobileOpeningIntro />
        <Navbar />
        <main>
          <HeroSection />
          <CircuitConnector />
          <WorkflowPlaygroundSection
            onBuildForMe={handleBuildWorkflowForMe}
          />
          <BenefitsStrip />
          <AboutSection />
          <ServicesSection
            onSelectServiceForEnquiry={(title) => setSelectedService(title)}
          />
          <IndustriesSection />
          <ProcessSection />
          <WhyChooseSection />
          <TechStackSection />
          <ProjectsSection />
          <FaqSection />
          <FinalCtaSection />
          <ContactSection
            preselectedService={selectedService}
            prefilledDescription={workflowSummary}
          />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}

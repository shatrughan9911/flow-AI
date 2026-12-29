"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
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

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#17221C]">
      <Navbar />
      <main>
        <HeroSection />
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
        <ContactSection preselectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}

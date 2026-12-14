"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WorkBench from "@/components/WorkBench";
import LegalEngine from "@/components/LegalEngine";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import OnboardingModal from "@/components/OnboardingModal";
import { StripeBgGuides } from "@/components/ui/stripe-bg-guides";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [initialOab, setInitialOab] = useState("");

  const handleOpenTrial = (oab?: string) => {
    if (oab) setInitialOab(oab);
    setModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#F6F4EE] text-[#12151C] flex flex-col font-sans relative selection:bg-[#0D4A38] selection:text-[#F6F4EE] overflow-x-hidden">
      {/* Cult UI: Architectural Dossier Column Guides */}
      <StripeBgGuides columnCount={6} glowColor="rgba(13, 74, 56, 0.14)" />

      <Navbar onOpenTrial={() => handleOpenTrial()} />
      <Hero onOpenTrial={handleOpenTrial} />
      <WorkBench />
      <LegalEngine />
      <Pricing onOpenTrial={() => handleOpenTrial()} />
      <Faq />
      <Footer />
      <OnboardingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialOab={initialOab}
      />
    </main>
  );
}

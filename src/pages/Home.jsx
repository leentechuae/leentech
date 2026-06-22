import React from "react";
import HeroSection from "../components/home/HeroSection";
import ValuesSection from "../components/home/ValuesSection";
import WhyChooseSection from "../components/home/WhyChooseSection";
import ServicesPreview from "../components/home/ServicesPreview";
import StatsSection from "../components/home/StatsSection";
import CTASection from "../components/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ValuesSection />
      <ServicesPreview />
      <StatsSection />
      <WhyChooseSection />
      <CTASection />
    </>
  );
}

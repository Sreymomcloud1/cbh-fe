import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

import HeroSection from "../../components/about/HeroSection";
import StatsSection from "../../components/about/StatsSection";
import MissionSection from "../../components/about/MissionSection";
import ValuesSection from "../../components/about/ValuesSection";
import FoundersSection from "../../components/about/FoundersSection";
import CTASection from "../../components/about/CTASection";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <StatsSection />
        <MissionSection />
        <ValuesSection />
        <FoundersSection />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  );
}
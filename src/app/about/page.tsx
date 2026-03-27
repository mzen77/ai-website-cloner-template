import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { AboutHeroSection } from "@/components/about/HeroSection";
import { ValuePropositionsSection } from "@/components/about/ValuePropositionsSection";
import { StatsSection } from "@/components/about/StatsSection";
import { AboutDetailSection } from "@/components/about/AboutDetailSection";
import { MilestonesSection } from "@/components/about/MilestonesSection";
import { AboutTestimonialsSection } from "@/components/about/TestimonialsSection";
import { WhyChooseUsSection } from "@/components/about/WhyChooseUsSection";
import { TrustSection } from "@/components/about/TrustSection";
import { TeamSection } from "@/components/about/TeamSection";

export const metadata: Metadata = {
  title: "About - Cloudify",
  description:
    "Learn about Cloudify — our mission, values, milestones, and the team behind customized digital solutions for your business.",
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutHeroSection />
      <ValuePropositionsSection />
      <StatsSection />
      <AboutDetailSection />
      <MilestonesSection />
      <AboutTestimonialsSection />
      <WhyChooseUsSection />
      <TrustSection />
      <TeamSection />
      <CTASection />
      <Footer />
    </main>
  );
}

import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { AboutSlideSection } from "@/components/about/AboutSlideSection";
import { MilestonesSection } from "@/components/about/MilestonesSection";
import { AboutTestimonialSection } from "@/components/about/AboutTestimonialSection";
import { WhyChooseUsSection } from "@/components/about/WhyChooseUsSection";
import { TrustedBySection } from "@/components/about/TrustedBySection";
import { TeamSection } from "@/components/about/TeamSection";
import { CTASection } from "@/components/CTASection";
import { FooterSection } from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "About - Cloudify",
  description:
    "Learn about Cloudify — our mission, values, milestones, and the team behind customized digital solutions for your business.",
};

export default function AboutPage() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <AboutHeroSection />
      <AboutSlideSection />
      <MilestonesSection />
      <AboutTestimonialSection />
      <WhyChooseUsSection />
      <TrustedBySection />
      <TeamSection />
      <CTASection />
      <FooterSection />
    </div>
  );
}

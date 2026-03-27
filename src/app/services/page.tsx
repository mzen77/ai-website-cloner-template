import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ServicesHeroSection } from "@/components/services/ServicesHeroSection";
import { ServicesGridSection } from "@/components/services/ServicesGridSection";
import { SuccessStoriesSection } from "@/components/services/SuccessStoriesSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services - Cloudify",
  description:
    "Explore our suite of tailored digital services designed to help businesses grow, innovate, and operate with confidence.",
};

export default function ServicesPage() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <ServicesHeroSection />
      <ServicesGridSection />
      <SuccessStoriesSection />
      <CTASection />
      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { SuccessStories } from "@/components/services/SuccessStories";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services - Cloudify",
  description:
    "Explore our suite of tailored digital services designed to help businesses grow, innovate, and operate with confidence.",
};

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <ServicesHero />
      <ServicesGrid />
      <SuccessStories />
      <CTASection />
      <Footer />
    </main>
  );
}

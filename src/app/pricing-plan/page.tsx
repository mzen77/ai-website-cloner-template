import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { SuccessStories } from "@/components/SuccessStories";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Pricing - Cloudify",
};

export default function PricingPlanPage() {
  return (
    <main>
      <Navbar />
      <PricingSection />
      <SuccessStories />
      <CTASection />
      <Footer />
    </main>
  );
}

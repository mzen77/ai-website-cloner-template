import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { SuccessStories } from "@/components/SuccessStories";
import { CTASection } from "@/components/CTASection";
import { FooterSection } from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "Pricing - Cloudify",
  description:
    "Choose a plan that fits your needs, from basic assistance to advanced AI-powered automation.",
  openGraph: {
    title: "Pricing - Cloudify",
    description:
      "Flexible pricing for every need. Choose a plan that fits your needs.",
    images: ["/seo/og-image.webp"],
    type: "website",
  },
};

export default function PricingPlanPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-[100px]">
        <PricingSection />
      </div>
      <SuccessStories />
      <CTASection />
      <FooterSection />
    </main>
  );
}

import type { Metadata } from "next";
import { ProjectListingContent } from "@/components/ProjectListingContent";

export const metadata: Metadata = {
  title: "Projects - Cloudify",
  description:
    "Showcasing our most innovative work. Explore our portfolio of digital solutions, branding, and strategy projects.",
};

export default function ProjectListingPage() {
  return <ProjectListingContent />;
}

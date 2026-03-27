import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import { ProjectPostContent } from "@/components/ProjectPostContent";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const title = project
    ? `${project.title} - Cloudify`
    : "Project - Cloudify";
  const description = project
    ? `Explore the ${project.title} project. ${project.tags.join(", ")}.`
    : "Explore our project portfolio.";

  return { title, description };
}

export default async function ProjectPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectPostContent slug={slug} />;
}

import type { Metadata } from "next";
import { services } from "@/lib/services";
import { ServicePostContent } from "@/components/ServicePostContent";

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const title = service
    ? `${service.title} - Cloudify`
    : "Service - Cloudify";
  const description = service
    ? service.description
    : "Explore our professional services.";

  return { title, description };
}

export default async function ServicePostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServicePostContent slug={slug} />;
}

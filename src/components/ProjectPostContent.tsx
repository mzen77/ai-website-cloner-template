"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { projects } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

interface ProjectPostContentProps {
  slug: string;
}

export function ProjectPostContent({ slug }: ProjectPostContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (!contentRef.current) return;

    const ctx = gsap.context(() => {
      const elements = contentRef.current?.querySelectorAll("[data-anim]");
      if (!elements) return;
      gsap.fromTo(
        elements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        }
      );
    });

    return () => ctx.revert();
  }, []);

  if (!project) {
    return (
      <main>
        <Navbar />
        <section className="flex min-h-[60vh] items-center justify-center">
          <p className="font-mono text-lg text-foreground-muted">
            Project not found.
          </p>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      <section
        className="bg-cover bg-center pt-40 pb-20"
        style={{ backgroundImage: "url(/images/hero-bg.webp)" }}
      >
        <div ref={contentRef} className="mx-auto max-w-[900px] px-6">
          {/* Title */}
          <h1
            data-anim
            className="mb-6 font-serif text-white"
            style={{
              fontSize: 56,
              lineHeight: "62px",
              letterSpacing: "-1px",
            }}
          >
            {project.title}
          </h1>

          {/* Tags */}
          <div data-anim className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block rounded-full border border-white/40 px-4 py-1 font-mono text-xs uppercase tracking-wide text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white" style={{ padding: "80px 0" }}>
        <div className="mx-auto max-w-[900px] px-6">
          {/* Featured Image */}
          <div className="mb-12 overflow-hidden" style={{ borderRadius: 16 }}>
            <div className="relative" style={{ aspectRatio: "16 / 9" }}>
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 900px) 100vw, 900px"
                priority
              />
            </div>
          </div>

          {/* Description */}
          <div className="mb-12 space-y-6">
            <p
              className="font-mono text-base leading-relaxed"
              style={{ color: "#595959" }}
            >
              In today&apos;s rapidly evolving digital landscape, businesses need
              more than just a presence online &mdash; they need a strategic
              approach that aligns technology with business goals. This project
              focused on developing a comprehensive digital strategy that
              transforms how our client connects with their audience, optimizes
              operations, and drives measurable growth.
            </p>
            <p
              className="font-mono text-base leading-relaxed"
              style={{ color: "#595959" }}
            >
              Our team conducted in-depth research, competitive analysis, and
              stakeholder interviews to understand the unique challenges and
              opportunities. From there, we designed and implemented solutions
              that seamlessly integrate branding, user experience, and
              cutting-edge technology into a cohesive digital ecosystem.
            </p>
            <p
              className="font-mono text-base leading-relaxed"
              style={{ color: "#595959" }}
            >
              The result is a platform that not only looks stunning but performs
              exceptionally &mdash; delivering higher engagement rates, improved
              conversion funnels, and a scalable foundation for future
              innovation. Every design decision was data-informed, every
              interaction carefully crafted to guide users toward meaningful
              actions.
            </p>
          </div>

          {/* Back Button */}
          <Link
            href="/project"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm uppercase tracking-wider text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#1a1a1a" }}
          >
            <ArrowLeft className="size-4" />
            Back to Projects
          </Link>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}

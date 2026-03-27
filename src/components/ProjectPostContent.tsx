"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/Navbar";
import { CTASection } from "@/components/CTASection";
import { FooterSection } from "@/components/FooterSection";
import { projects } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

interface ProjectPostContentProps {
  slug: string;
}

export function ProjectPostContent({ slug }: ProjectPostContentProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const els = heroRef.current.querySelectorAll("[data-hero-anim]");
        gsap.fromTo(
          els,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          }
        );
      }

      if (contentRef.current) {
        const els = contentRef.current.querySelectorAll("[data-content-anim]");
        gsap.fromTo(
          els,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  if (!project) {
    return (
      <main>
        <Navbar />
        <section className="flex min-h-[60vh] items-center justify-center pt-[200px]">
          <p className="font-mono text-lg text-foreground-muted">
            Project not found.
          </p>
        </section>
        <FooterSection />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      {/* Hero - beige background, not dark */}
      <section className="pt-[200px] pb-[112px] max-md:pt-[140px] max-md:pb-[64px]">
        <div className="mx-auto max-w-[1310px] px-[15px]">
          {/* Title Box */}
          <div ref={heroRef}>
            <div className="flex flex-col gap-[24px] lg:flex-row lg:justify-between">
              {/* Left: Title area */}
              <div className="flex flex-col gap-[16px]" style={{ maxWidth: 608 }}>
                {/* Section label */}
                <div data-hero-anim className="section-label">
                  Brand Identity
                </div>

                {/* Title */}
                <h1
                  data-hero-anim
                  className="font-serif text-[72px] leading-[79.2px] text-black max-lg:text-[48px] max-lg:leading-[52.8px] max-md:text-[36px] max-md:leading-[40px]"
                  style={{ letterSpacing: "-0.544px" }}
                >
                  {project.title}
                </h1>

                {/* Description */}
                <p
                  data-hero-anim
                  className="font-mono text-[16px] uppercase leading-[1.5] text-foreground-muted max-w-[520px]"
                  style={{ letterSpacing: "-0.544px" }}
                >
                  Sonder Goods is a modern lifestyle brand focused on handcrafted
                  products that combine quality, comfort, and timeless design.
                </p>
              </div>

              {/* Right: Client / Duration / Services */}
              <div
                data-hero-anim
                className="flex gap-[48px] max-md:gap-[32px] max-md:flex-wrap"
              >
                <div className="flex flex-col gap-[8px]">
                  <span className="font-serif text-[48px] leading-[1.1] text-black max-md:text-[32px]">
                    Client
                  </span>
                  <span className="font-mono text-[16px] text-foreground-muted">
                    Jonson Roy
                  </span>
                </div>
                <div className="flex flex-col gap-[8px]">
                  <span className="font-serif text-[48px] leading-[1.1] text-black max-md:text-[32px]">
                    Duration
                  </span>
                  <span className="font-mono text-[16px] text-foreground-muted">
                    08 Month
                  </span>
                </div>
                <div className="flex flex-col gap-[8px]">
                  <span className="font-serif text-[48px] leading-[1.1] text-black max-md:text-[32px]">
                    Services
                  </span>
                  <span className="font-mono text-[16px] text-foreground-muted">
                    {project.tagDisplay}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Images */}
          <div className="mt-[48px] grid grid-cols-1 gap-[24px] md:grid-cols-2">
            <div className="overflow-hidden rounded-[10px]">
              <div className="relative" style={{ aspectRatio: "16 / 10" }}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-[10px]">
              <div className="relative" style={{ aspectRatio: "16 / 10" }}>
                <Image
                  src="/images/project-image-3.webp"
                  alt={`${project.title} - detail`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div
            ref={contentRef}
            className="mx-auto mt-[64px]"
            style={{ maxWidth: 733 }}
          >
            {/* Work Background */}
            <h2
              data-content-anim
              className="mb-[20px] font-serif text-[32px] leading-[1.2] text-black"
            >
              Work Background
            </h2>
            <p
              data-content-anim
              className="mb-[20px] font-mono text-[16px] uppercase leading-[1.6]"
              style={{ color: "#797979" }}
            >
              Sonder Goods wanted a digital platform that captured the soul of their
              handcrafted products while making online shopping effortless for
              customers. We were tasked with building a complete e-commerce
              experience that balanced artisan aesthetics with modern functionality.
            </p>
            <p
              data-content-anim
              className="mb-[40px] font-mono text-[16px] uppercase leading-[1.6]"
              style={{ color: "#797979" }}
            >
              The design emphasizes product quality through large imagery, minimalist
              spacing, and intuitive navigation. Every section&mdash;from the homepage
              hero to the product detail pages&mdash;was designed to feel warm,
              intentional, and brand-aligned.
            </p>

            {/* The Outcome */}
            <h2
              data-content-anim
              className="mb-[20px] font-serif text-[32px] leading-[1.2] text-black"
            >
              The Outcome
            </h2>
            <p
              data-content-anim
              className="mb-[20px] font-mono text-[16px] uppercase leading-[1.6]"
              style={{ color: "#797979" }}
            >
              The final design transformed Sonder Goods into a polished,
              user-friendly digital brand experience. Customers can now explore
              products more comfortably, understand the brand story, and complete
              purchases with confidence.
            </p>
            <p
              data-content-anim
              className="mb-[40px] font-mono text-[16px] uppercase leading-[1.6]"
              style={{ color: "#797979" }}
            >
              The design emphasizes product quality through large imagery, minimalist
              spacing, and intuitive navigation. Every section&mdash;from the homepage
              hero to the product detail pages&mdash;was designed to feel warm,
              intentional, and brand-aligned.
            </p>

            {/* Back to Project button */}
            <div data-content-anim>
              <Link href="/project" className="primary-button">
                <span>Back to Project</span>
                <span className="icon-box">
                  <Image
                    src="/images/button-arrow.svg"
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <FooterSection />
    </main>
  );
}

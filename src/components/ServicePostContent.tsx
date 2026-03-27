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
import { services } from "@/lib/services";

gsap.registerPlugin(ScrollTrigger);

interface ServicePostContentProps {
  slug: string;
}

export function ServicePostContent({ slug }: ServicePostContentProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const service = services.find((s) => s.slug === slug);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll("[data-hero-anim]"),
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

      // Content animation on scroll
      if (contentRef.current) {
        const elements =
          contentRef.current.querySelectorAll("[data-content-anim]");
        gsap.fromTo(
          elements,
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

  if (!service) {
    return (
      <main>
        <Navbar />
        <section className="flex min-h-[60vh] items-center justify-center">
          <p className="font-mono text-lg text-foreground-muted">
            Service not found.
          </p>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section
        className="bg-cover bg-center pt-40 pb-20"
        style={{ backgroundImage: "url(/images/hero-bg.webp)" }}
      >
        <div ref={heroRef} className="mx-auto max-w-[900px] px-6">
          <div data-hero-anim className="mb-3 flex items-center gap-2">
            <span
              className="inline-block size-2 rounded-full"
              style={{ backgroundColor: "#c9685f" }}
            />
            <span className="font-mono text-sm uppercase tracking-wide text-white">
              {service.subtitle}
            </span>
          </div>
          <h1
            data-hero-anim
            className="mb-6 font-serif text-white"
            style={{
              fontSize: 56,
              lineHeight: "62px",
              letterSpacing: "-1px",
            }}
          >
            {service.title}
          </h1>
          <p
            data-hero-anim
            className="max-w-[600px] font-mono text-base leading-relaxed text-white/80"
          >
            {service.description}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white" style={{ padding: "80px 0" }}>
        <div ref={contentRef} className="mx-auto max-w-[900px] px-6">
          {/* Featured Image */}
          <div
            data-content-anim
            className="mb-14 overflow-hidden"
            style={{ borderRadius: 16 }}
          >
            <div className="relative" style={{ aspectRatio: "16 / 9" }}>
              <Image
                src="/images/services-details-image.webp"
                alt={`${service.title} - featured`}
                fill
                className="object-cover"
                sizes="(max-width: 900px) 100vw, 900px"
                priority
              />
            </div>
          </div>

          {/* Block Quote */}
          <blockquote
            data-content-anim
            className="mb-14 border-l-4 py-2 pl-8"
            style={{ borderColor: "#c9685f" }}
          >
            <p
              className="font-serif italic"
              style={{
                fontSize: 28,
                lineHeight: "38px",
                color: "#222",
              }}
            >
              &ldquo;Design is not just what it looks like and feels like.
              Design is how it works.&rdquo;
            </p>
          </blockquote>

          {/* Branding Section */}
          <div data-content-anim className="mb-10">
            <h2
              className="mb-4 font-serif"
              style={{
                fontSize: 36,
                lineHeight: "44px",
                letterSpacing: "-0.5px",
                color: "#000",
              }}
            >
              Branding
            </h2>
            <p
              className="font-mono text-base leading-relaxed"
              style={{ color: "#595959" }}
            >
              A strong brand is the foundation of every successful business. Our
              branding process goes beyond logo design &mdash; we create
              comprehensive visual identities that communicate your values,
              differentiate you from competitors, and build lasting connections
              with your audience. From brand strategy and positioning to visual
              systems and guidelines, every element is crafted with purpose and
              precision.
            </p>
          </div>

          {/* Prototyping Section */}
          <div data-content-anim className="mb-14">
            <h2
              className="mb-4 font-serif"
              style={{
                fontSize: 36,
                lineHeight: "44px",
                letterSpacing: "-0.5px",
                color: "#000",
              }}
            >
              Prototyping
            </h2>
            <p
              className="font-mono text-base leading-relaxed"
              style={{ color: "#595959" }}
            >
              Prototyping is where ideas come to life before full-scale
              development begins. We use rapid prototyping methodologies to
              validate concepts, test user flows, and iterate quickly based on
              real feedback. This approach minimizes risk, reduces development
              costs, and ensures the final product meets both user needs and
              business objectives.
            </p>
          </div>

          {/* Secondary Image */}
          <div
            data-content-anim
            className="mb-14 overflow-hidden"
            style={{ borderRadius: 16 }}
          >
            <div className="relative" style={{ aspectRatio: "16 / 9" }}>
              <Image
                src="/images/services-common-image.webp"
                alt={`${service.title} - process`}
                fill
                className="object-cover"
                sizes="(max-width: 900px) 100vw, 900px"
              />
            </div>
          </div>

          {/* Creative Boundaries Section */}
          <div data-content-anim className="mb-14">
            <h2
              className="mb-4 font-serif"
              style={{
                fontSize: 36,
                lineHeight: "44px",
                letterSpacing: "-0.5px",
                color: "#000",
              }}
            >
              Creative Boundaries
            </h2>
            <p
              className="font-mono text-base leading-relaxed"
              style={{ color: "#595959" }}
            >
              The most innovative work happens at the intersection of creativity
              and constraint. We embrace creative boundaries as a catalyst for
              inventive solutions &mdash; working within defined parameters
              pushes us to think differently and deliver work that is both
              functional and extraordinary. Our process balances bold creative
              vision with strategic discipline to produce outcomes that exceed
              expectations.
            </p>
          </div>

          {/* Back Button */}
          <div data-content-anim>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm uppercase tracking-wider text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#1a1a1a" }}
            >
              <ArrowLeft className="size-4" />
              Back to Services
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}

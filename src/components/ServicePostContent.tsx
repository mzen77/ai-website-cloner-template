"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/Navbar";
import { CTASection } from "@/components/CTASection";
import { FooterSection } from "@/components/FooterSection";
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
        <section className="flex min-h-[60vh] items-center justify-center pt-[200px]">
          <p className="font-mono text-lg text-foreground-muted">
            Service not found.
          </p>
        </section>
        <FooterSection />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      {/* Hero - beige background */}
      <section className="pt-[200px] pb-[112px] max-md:pt-[140px] max-md:pb-[64px]">
        <div className="mx-auto max-w-[1310px] px-[15px]">
          {/* Title area */}
          <div ref={heroRef} className="flex flex-col gap-[16px]" style={{ maxWidth: 608 }}>
            <div data-hero-anim className="section-label">
              {service.subtitle}
            </div>
            <h1
              data-hero-anim
              className="font-serif text-[72px] leading-[79.2px] text-black max-lg:text-[48px] max-lg:leading-[52.8px] max-md:text-[36px] max-md:leading-[40px]"
              style={{ letterSpacing: "-0.544px" }}
            >
              {service.title}
            </h1>
            <p
              data-hero-anim
              className="max-w-[520px] font-mono text-[16px] uppercase leading-[1.5] text-foreground-muted"
              style={{ letterSpacing: "-0.544px" }}
            >
              {service.description}
            </p>
          </div>

          {/* Featured Image */}
          <div
            data-hero-anim
            className="mt-[48px] overflow-hidden rounded-[16px]"
          >
            <div className="relative" style={{ aspectRatio: "16 / 9" }}>
              <Image
                src="/images/services-details-image.webp"
                alt={`${service.title} - featured`}
                fill
                className="object-cover"
                sizes="(max-width: 1310px) 100vw, 1310px"
                priority
              />
            </div>
          </div>

          {/* Content */}
          <div
            ref={contentRef}
            className="mx-auto mt-[64px]"
            style={{ maxWidth: 733 }}
          >
            {/* Block Quote */}
            <blockquote
              data-content-anim
              className="mb-[40px] border-l-[3px] border-accent py-2 pl-[24px]"
            >
              <p className="font-mono text-[16px] text-black">
                &ldquo;Design is not just what it looks like and feels like.
                Design is how it works.&rdquo;
              </p>
            </blockquote>

            {/* Branding Section */}
            <div data-content-anim className="mb-[32px]">
              <h2 className="mb-[16px] font-serif text-[32px] leading-[1.2] text-black">
                Branding
              </h2>
              <p
                className="font-mono text-[16px] uppercase leading-[1.6]"
                style={{ color: "#797979" }}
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
            <div data-content-anim className="mb-[40px]">
              <h2 className="mb-[16px] font-serif text-[32px] leading-[1.2] text-black">
                Prototyping
              </h2>
              <p
                className="font-mono text-[16px] uppercase leading-[1.6]"
                style={{ color: "#797979" }}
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
              className="mb-[40px] overflow-hidden rounded-[16px]"
            >
              <div className="relative" style={{ aspectRatio: "16 / 9" }}>
                <Image
                  src="/images/services-common-image.webp"
                  alt={`${service.title} - process`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 733px) 100vw, 733px"
                />
              </div>
            </div>

            {/* Creative Boundaries Section */}
            <div data-content-anim className="mb-[40px]">
              <h2 className="mb-[16px] font-serif text-[32px] leading-[1.2] text-black">
                Creative Boundaries
              </h2>
              <p
                className="font-mono text-[16px] uppercase leading-[1.6]"
                style={{ color: "#797979" }}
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
              <Link href="/services" className="primary-button">
                <span>Back to Services</span>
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

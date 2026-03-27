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

export function ProjectListingContent() {
  const heroRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero heading animation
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

      // Grid cards stagger animation on scroll
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll("[data-project-card]");
        gsap.from(cards, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main>
      <Navbar />

      {/* Main Section - beige background, no dark hero */}
      <section className="pt-[200px] pb-[112px] max-md:pt-[140px] max-md:pb-[64px]">
        <div className="mx-auto max-w-[1310px] px-[15px]">
          {/* Title Box */}
          <div
            ref={heroRef}
            className="mb-[64px] flex flex-col items-start gap-[16px] max-md:mb-[40px]"
            style={{ maxWidth: 570 }}
          >
            <div data-hero-anim className="section-label">
              Portfolio
            </div>
            <h2
              data-hero-anim
              className="font-serif text-[72px] leading-[79.2px] text-black max-lg:text-[48px] max-lg:leading-[52.8px] max-md:text-[36px] max-md:leading-[40px]"
              style={{ letterSpacing: "-0.544px" }}
            >
              Showcasing Our Most Innovative Work
            </h2>
          </div>

          {/* Project Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-[32px] md:grid-cols-2"
          >
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/project-post/${project.slug}`}
                data-project-card
                className="group block"
              >
                {/* Image container */}
                <div className="overflow-hidden rounded-[10px]">
                  <div className="relative" style={{ aspectRatio: "624 / 420" }}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-[400ms] ease-in-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Tags / Category */}
                <p
                  className="mt-[16px] font-mono text-[16px] uppercase text-foreground-muted"
                >
                  {project.tagDisplay}
                </p>

                {/* Title */}
                <h3
                  className="mt-[8px] font-serif text-[40px] leading-[52px] text-black max-md:text-[28px] max-md:leading-[36px]"
                  style={{ letterSpacing: "-1px" }}
                >
                  {project.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <FooterSection />
    </main>
  );
}

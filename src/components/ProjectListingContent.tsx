"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/Navbar";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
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

      {/* Hero */}
      <section
        className="bg-cover bg-center pt-40 pb-20"
        style={{ backgroundImage: "url(/images/hero-bg.webp)" }}
      >
        <div ref={heroRef} className="mx-auto max-w-[1280px] px-6">
          <div data-hero-anim className="mb-4 flex items-center gap-2">
            <span
              className="inline-block size-2 rounded-full"
              style={{ backgroundColor: "#c9685f" }}
            />
            <span className="font-mono text-sm uppercase tracking-wide text-white">
              Portfolio
            </span>
          </div>
          <h1
            data-hero-anim
            className="max-w-[700px] font-serif text-white"
            style={{
              fontSize: 56,
              lineHeight: "62px",
              letterSpacing: "-1px",
            }}
          >
            Showcasing Our Most Innovative Work
          </h1>
        </div>
      </section>

      {/* Project Grid */}
      <section className="bg-white" style={{ padding: "80px 0" }}>
        <div className="mx-auto max-w-[1280px] px-6">
          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-8 md:grid-cols-2"
          >
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/project-post/${project.slug}`}
                data-project-card
                className="group block"
              >
                {/* Image container */}
                <div className="overflow-hidden" style={{ borderRadius: 10 }}>
                  <div className="relative" style={{ aspectRatio: "3 / 2" }}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-[400ms] ease-in-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block rounded-full border border-gray-300 font-mono uppercase"
                      style={{
                        padding: "4px 12px",
                        fontFamily: "var(--font-mono)",
                        fontSize: 12,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3
                  className="mt-4 font-serif"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 40,
                    lineHeight: "52px",
                    letterSpacing: "-1px",
                    color: "#000",
                  }}
                >
                  {project.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}

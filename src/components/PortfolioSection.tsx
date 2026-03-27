"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ProjectCard {
  href: string;
  image: string;
  tags: string[];
  title: string;
}

const projects: ProjectCard[] = [
  {
    href: "/project-post/toward-smarter-business-decisions",
    image: "/images/project-image-1.webp",
    tags: ["SEO Marketing", "Social Media"],
    title: "Toward Smarter Business Decisions",
  },
  {
    href: "/project-post/consulting-solutions-for-real-growth",
    image: "/images/portfolio-image-2.webp",
    tags: ["Advertisement", "SEO"],
    title: "Consulting Solutions for Real Growth",
  },
  {
    href: "/project-post/where-challenges-become-opportunities",
    image: "/images/project-image-3.webp",
    tags: ["Email Marketing"],
    title: "Where Challenges Become Opportunities",
  },
  {
    href: "/project-post/transforming-challenges-into-opportunities",
    image: "/images/portfolio-image-4.webp",
    tags: ["Packaging", "Social Media"],
    title: "Transforming Challenges Into Opportunities",
  },
];

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cardsContainer = cardsRef.current;
    if (!section || !cardsContainer) return;

    const cards = cardsContainer.querySelectorAll("[data-portfolio-card]");
    const images = cardsContainer.querySelectorAll("[data-portfolio-image]");

    const ctx = gsap.context(() => {
      // Cards fade up with stagger on scroll
      gsap.from(cards, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsContainer,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none none",
        },
      });

      // Subtle parallax effect on images
      images.forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: image.closest("[data-portfolio-card]"),
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white"
      style={{ padding: "120px 0" }}
    >
      <div className="mx-auto" style={{ maxWidth: 1280, padding: "0 20px" }}>
        {/* Top area */}
        <div className="mb-16 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            {/* Section label */}
            <div className="mb-4 flex items-center gap-2">
              <span
                className="inline-block size-2 rounded-full"
                style={{ backgroundColor: "#c9685f" }}
              />
              <span
                className="font-mono text-sm uppercase tracking-wide"
                style={{ fontFamily: "var(--font-mono)", fontSize: 14 }}
              >
                Portfolio
              </span>
            </div>

            {/* Title */}
            <h2
              className="mb-4 font-serif"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: 48,
                lineHeight: "56px",
                letterSpacing: "-1px",
                color: "#000",
              }}
            >
              Showcasing Our Most Innovative Work
            </h2>

            {/* Description */}
            <p className="text-base leading-relaxed text-gray-600">
              Cloudify helps businesses manage, optimize, and scale their cloud
              infrastructure effortlessly.
            </p>
          </div>

          {/* View all Project button */}
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-transparent px-6 py-3 text-sm font-medium text-white transition-colors hover:opacity-90"
            style={{ backgroundColor: "#1a1a1a" }}
          >
            View all Project
          </Link>
        </div>

        {/* Project Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {projects.map((project) => (
            <Link
              key={project.href}
              href={project.href}
              data-portfolio-card
              className="group block"
            >
              {/* Image container */}
              <div
                className="overflow-hidden"
                style={{ borderRadius: 10 }}
              >
                <div className="relative" style={{ aspectRatio: "3 / 2" }}>
                  <Image
                    data-portfolio-image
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
  );
}

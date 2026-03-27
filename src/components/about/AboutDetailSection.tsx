"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AboutDetailSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll("[data-detail-card]");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Heading area */}
        <div
          ref={headingRef}
          className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between"
        >
          <div className="flex-1">
            <div className="mb-6 flex items-center gap-2">
              <span className="inline-block size-2 rounded-full bg-accent" />
              <span className="font-mono text-[14px] uppercase tracking-wider text-[#595959]">
                About Us
              </span>
            </div>
            <h2
              className="max-w-xl font-serif"
              style={{
                fontSize: "48px",
                lineHeight: "52.8px",
                letterSpacing: "-0.544px",
              }}
            >
              Building Customized Solutions Your Business
            </h2>
          </div>
          <p className="max-w-md font-mono text-base leading-relaxed text-[#595959] lg:pt-12">
            We create digital solutions that empower businesses to grow, scale,
            and connect with their audience. Our approach combines strategy,
            design, and technology.
          </p>
        </div>

        {/* Cards grid */}
        <div ref={cardsRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Our Mission */}
          <div
            data-detail-card
            className="overflow-hidden rounded-2xl bg-white"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/about-card-image-1.webp"
                alt="Our Mission"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="p-8">
              <h3 className="mb-3 font-serif text-3xl">Our Mission</h3>
              <p className="font-mono text-sm leading-relaxed text-[#595959]">
                To empower businesses with innovative digital solutions that
                drive growth and create meaningful user experiences.
              </p>
            </div>
          </div>

          {/* Our Values */}
          <div
            data-detail-card
            className="overflow-hidden rounded-2xl bg-white"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/about-card-image-2.webp"
                alt="Our Values"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="p-8">
              <h3 className="mb-3 font-serif text-3xl">Our Values</h3>
              <p className="font-mono text-sm leading-relaxed text-[#595959]">
                We believe in transparency, collaboration, and delivering
                exceptional quality in everything we create.
              </p>
            </div>
          </div>

          {/* Third card */}
          <div
            data-detail-card
            className="overflow-hidden rounded-2xl bg-white"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/about-card-image-3.webp"
                alt="Our Approach"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="p-8">
              <h3 className="mb-3 font-serif text-3xl">Our Approach</h3>
              <p className="font-mono text-sm leading-relaxed text-[#595959]">
                Strategy-first thinking combined with creative execution to
                deliver results that exceed expectations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

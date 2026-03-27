"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Milestone {
  year: string;
  title: string;
  description: string;
}

const milestones: Milestone[] = [
  {
    year: "2022",
    title: "Site of the day",
    description: "Recognized for outstanding web design and user experience.",
  },
  {
    year: "2023",
    title: "Red dot design awards",
    description: "Honored with a prestigious Red Dot Design Award for creative excellence.",
  },
  {
    year: "2024",
    title: "Webby awards finalist",
    description: "Named a finalist in the Webby Awards for digital innovation.",
  },
  {
    year: "2025",
    title: "100+ clients served",
    description: "Reached the milestone of serving over 100 clients worldwide.",
  },
  {
    year: "2026",
    title: "Global expansion",
    description: "Expanded operations to serve clients across four continents.",
  },
];

export function MilestonesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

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

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (timelineRef.current) {
        const items = timelineRef.current.querySelectorAll("[data-milestone]");
        gsap.fromTo(
          items,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Heading */}
        <div ref={headingRef} className="mb-16">
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-accent" />
            <span className="font-mono text-[14px] uppercase tracking-wider text-[#595959]">
              Milestones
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
            Celebrating Milestones
          </h2>
          <p className="mt-4 max-w-md font-mono text-base leading-relaxed text-[#595959]">
            Successes That Define Our Journey
          </p>
        </div>

        {/* Content: Image + Timeline */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Featured image */}
          <div ref={imageRef} className="overflow-hidden rounded-2xl">
            <Image
              src="/images/milestones-image.webp"
              alt="Celebrating milestones"
              width={640}
              height={480}
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Timeline */}
          <div ref={timelineRef} className="flex flex-col">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                data-milestone
                className="flex gap-6 border-b border-black/10 py-6 last:border-b-0"
              >
                <span className="shrink-0 font-mono text-sm uppercase tracking-wider text-[#c9685f]">
                  {milestone.year}
                </span>
                <div>
                  <h3 className="mb-1 font-serif text-2xl">{milestone.title}</h3>
                  <p className="font-mono text-sm leading-relaxed text-[#595959]">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

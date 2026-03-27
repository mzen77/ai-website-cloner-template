"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Pillar {
  number: string;
  title: string;
  description: string;
}

const pillars: Pillar[] = [
  {
    number: "01",
    title: "Biology",
    description:
      "Understanding the organic nature of digital ecosystems and designing solutions that grow naturally with your business.",
  },
  {
    number: "02",
    title: "Progress",
    description:
      "Continuous improvement and forward-thinking strategies that keep your brand ahead of the competition.",
  },
  {
    number: "03",
    title: "Research",
    description:
      "Data-driven insights and thorough market analysis form the foundation of every project we undertake.",
  },
  {
    number: "04",
    title: "Technology",
    description:
      "Leveraging cutting-edge tools and frameworks to build scalable, performant digital experiences.",
  },
  {
    number: "05",
    title: "Creativity",
    description:
      "Bold, original design thinking that sets your brand apart and creates memorable user experiences.",
  },
];

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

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

      if (pillarsRef.current) {
        const items = pillarsRef.current.querySelectorAll("[data-pillar]");
        gsap.fromTo(
          items,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: pillarsRef.current,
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
        {/* Heading */}
        <div ref={headingRef} className="mb-16">
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-accent" />
            <span className="font-mono text-[14px] uppercase tracking-wider text-[#595959]">
              Why Choose Us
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
            Businesses Choose Widora for Customized
          </h2>
        </div>

        {/* Pillars */}
        <div ref={pillarsRef} className="flex flex-col">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              data-pillar
              className="flex flex-col gap-4 border-b border-black/10 py-8 last:border-b-0 md:flex-row md:items-start md:gap-12"
            >
              <span className="shrink-0 font-mono text-sm text-[#c9685f]">
                {pillar.number}
              </span>
              <h3 className="shrink-0 font-serif text-[36px] leading-tight md:w-48">
                {pillar.title}
              </h3>
              <p className="max-w-md font-mono text-sm leading-relaxed text-[#595959]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  { value: 45, suffix: "K+", label: "Monthly visitors" },
  { value: 92, suffix: "%", label: "Return rate" },
  { value: 120, suffix: "K+", label: "Monthly page views" },
  { value: 8, suffix: "K+", label: "Email subscribers" },
];

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (statsRef.current) {
        const statBoxes = statsRef.current.querySelectorAll("[data-stat]");
        gsap.fromTo(
          statBoxes,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Number count-up
      numberRefs.current.forEach((el, i) => {
        if (!el) return;
        const stat = stats[i];
        const counter = { val: 0 };

        gsap.to(counter, {
          val: stat.value,
          duration: 2,
          ease: "power1.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            if (el) {
              el.textContent = `${Math.round(counter.val)}${stat.suffix}`;
            }
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Large featured image */}
        <div ref={imageRef} className="mb-16 overflow-hidden rounded-2xl">
          <Image
            src="/images/about-large-image.webp"
            alt="About Cloudify"
            width={1280}
            height={600}
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Stats grid */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 gap-6 md:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              data-stat
              className="rounded-2xl border border-black/5 bg-page p-8 text-center"
            >
              <span
                ref={(el) => {
                  numberRefs.current[index] = el;
                }}
                className="block font-serif text-[48px] leading-tight text-[#1c1c1c] md:text-[56px]"
              >
                0{stat.suffix}
              </span>
              <span className="mt-2 block font-mono text-sm uppercase tracking-wider text-[#595959]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

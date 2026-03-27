"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

const stats: StatItem[] = [
  {
    value: 30,
    suffix: "+",
    label: "Projects Completed",
    icon: "/images/status-icon-1.svg",
  },
  {
    value: 500,
    suffix: "+",
    label: "Projects Completed",
    icon: "/images/status-icon-2.svg",
  },
  {
    value: 20,
    suffix: "+",
    label: "Projects Completed",
    icon: "/images/status-icon-3.svg",
  },
  {
    value: 50,
    suffix: "+",
    label: "Projects Completed",
    icon: "/images/status-icon-4.svg",
  },
];

export function StatusSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const statsContainer = statsRef.current;
    if (!section || !statsContainer) return;

    const ctx = gsap.context(() => {
      // Stat boxes fade in with stagger
      const statBoxes = statsContainer.querySelectorAll("[data-stat-box]");
      gsap.fromTo(
        statBoxes,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsContainer,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Number count-up animation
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
    <section
      ref={sectionRef}
      className="bg-black py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        {/* Section Label */}
        <div className="mb-8 flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: "#c9685f" }}
          />
          <span
            className="font-mono text-[14px] uppercase tracking-wider text-white"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Success In Status
          </span>
        </div>

        {/* Large Heading */}
        <h1
          className="mb-16 max-w-4xl text-white md:mb-24"
          style={{
            fontFamily: "var(--font-instrument-serif), Georgia, serif",
            fontSize: "48px",
            lineHeight: "52.8px",
            letterSpacing: "-0.544px",
          }}
        >
          Your Ides brought to life with clear strategy creative design and
          smart technology
        </h1>

        {/* Stats Grid */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              data-stat-box
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
            >
              {/* Background decorative icon */}
              <div
                className="pointer-events-none absolute right-2 top-2 h-[120px] w-[120px] opacity-40"
                style={{
                  backgroundImage: `url(${stat.icon})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }}
              />

              {/* Stat number */}
              <span
                ref={(el) => {
                  numberRefs.current[index] = el;
                }}
                className="relative z-10 block text-white"
                style={{
                  fontFamily:
                    "var(--font-instrument-serif), Georgia, serif",
                  fontSize: "clamp(48px, 8vw, 80px)",
                  lineHeight: 1.1,
                }}
              >
                0{stat.suffix}
              </span>

              {/* Stat label */}
              <span className="relative z-10 mt-2 block text-sm text-white/60 md:text-base">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

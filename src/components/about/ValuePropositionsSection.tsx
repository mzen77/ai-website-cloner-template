"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, Monitor, Lightbulb, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ValueCard {
  icon: LucideIcon;
  title: string;
}

const values: ValueCard[] = [
  {
    icon: Zap,
    title: "Rapid Response Times to Customers",
  },
  {
    icon: Monitor,
    title: "Empowering brands with technology",
  },
  {
    icon: Lightbulb,
    title: "Turning ideas into seamless digital experiences",
  },
  {
    icon: Rocket,
    title: "Delivering innovative solutions",
  },
];

export function ValuePropositionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!section || !cards) return;

    const ctx = gsap.context(() => {
      const cardEls = cards.querySelectorAll("[data-value-card]");
      gsap.fromTo(
        cardEls,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cards,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6">
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                data-value-card
                className="rounded-2xl border border-black/10 bg-white p-8 transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="mb-6 flex size-14 items-center justify-center rounded-xl bg-[#c9685f]/10">
                  <Icon className="size-7 text-[#c9685f]" />
                </div>
                <h3 className="font-serif text-2xl leading-tight">{value.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

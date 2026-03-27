"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SuccessStory {
  image: string;
  icon: string;
  stat: number;
  suffix: string;
  label: string;
}

const stories: SuccessStory[] = [
  {
    image: "/images/success-image-1.webp",
    icon: "/images/success-icon-1.svg",
    stat: 87,
    suffix: "%",
    label: "Longer average Session Duration",
  },
  {
    image: "/images/success-image-2.webp",
    icon: "/images/success-icon-2.svg",
    stat: 78,
    suffix: "%",
    label: "Increase in demo Requests",
  },
];

function AnimatedCounter({
  target,
  suffix,
  shouldAnimate,
}: {
  target: number;
  suffix: string;
  shouldAnimate: boolean;
}) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!shouldAnimate || hasAnimated.current) return;
    hasAnimated.current = true;

    const counter = { value: 0 };
    gsap.to(counter, {
      value: target,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        setCount(Math.round(counter.value));
      },
    });
  }, [shouldAnimate, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function SuccessStoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);

  const handleInView = useCallback(() => {
    setShouldAnimate(true);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cardsContainer = cardsRef.current;

    if (!section || !header || !cardsContainer) return;

    const ctx = gsap.context(() => {
      // Animate header
      gsap.fromTo(
        header,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: header,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Animate cards
      const cards = cardsContainer.querySelectorAll("[data-success-card]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsContainer,
            start: "top 80%",
            toggleActions: "play none none none",
            onEnter: handleInView,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [handleInView]);

  return (
    <section
      ref={sectionRef}
      className="bg-white"
      style={{ paddingTop: 112, paddingBottom: 112 }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header */}
        <div ref={headerRef} className="mb-14">
          {/* Section label */}
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block h-[6px] w-[6px] rounded-full bg-black" />
            <span className="font-mono text-[12px] uppercase tracking-[1px]">
              Success Stories
            </span>
          </div>

          {/* Title */}
          <h2
            className="max-w-[700px] font-serif"
            style={{
              fontSize: "clamp(40px, 5vw, 72px)",
              lineHeight: "1.1",
              letterSpacing: "-0.544px",
            }}
          >
            Success Stories That Define Our Cloud Impact
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-[520px] font-mono text-[12px] uppercase leading-[1.73] tracking-[1px] text-[#888]">
            We specialize in building customized digital solutions that align
            with your business goals.
          </p>
        </div>

        {/* Story Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {stories.map((story) => (
            <div
              key={story.label}
              data-success-card=""
              className="group overflow-hidden rounded-[10px] bg-[#f5f5f5]"
            >
              {/* Image */}
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={story.image}
                  alt={story.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Icon + Metric */}
                <div className="mb-4 flex items-center gap-4">
                  <Image
                    src={story.icon}
                    alt=""
                    width={48}
                    height={48}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span
                    className="font-serif"
                    style={{
                      fontSize: "clamp(36px, 4vw, 56px)",
                      lineHeight: "1.1",
                      letterSpacing: "-0.544px",
                    }}
                  >
                    <AnimatedCounter
                      target={story.stat}
                      suffix={story.suffix}
                      shouldAnimate={shouldAnimate}
                    />
                  </span>
                </div>

                {/* Label */}
                <p className="font-mono text-[12px] uppercase tracking-[1px] text-[#888]">
                  {story.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

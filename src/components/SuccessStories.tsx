"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SuccessStory {
  image: string;
  icon: string;
  metric: string;
  label: string;
}

const stories: SuccessStory[] = [
  {
    image: "/images/success-image-1.webp",
    icon: "/images/success-icon-1.svg",
    metric: "76.87%",
    label: "Longer average Session Duration",
  },
  {
    image: "/images/success-image-2.webp",
    icon: "/images/success-icon-2.svg",
    metric: "1234x",
    label: "Increase in demo Requests",
  },
];

export function SuccessStories() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cardsContainer = cardsRef.current;
    if (!section || !cardsContainer) return;

    const cards = cardsContainer.querySelectorAll("[data-success-card]");

    const ctx = gsap.context(() => {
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
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-page"
      style={{ padding: "112px 0" }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header area */}
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            {/* Section label */}
            <div className="mb-4 flex items-center gap-2">
              <span className="inline-block size-2 rounded-full bg-[#c9685f]" />
              <span className="font-mono text-[14px] uppercase tracking-wider text-[#1a1a1a]">
                Success Stories
              </span>
            </div>

            {/* Heading */}
            <h2
              className="font-serif text-[#1a1a1a]"
              style={{
                fontSize: "48px",
                lineHeight: "52.8px",
                letterSpacing: "-0.544px",
              }}
            >
              Success Stories That Define Our Cloud Impact
            </h2>

            {/* Description */}
            <p className="mt-5 text-base leading-relaxed text-[#1a1a1a]/60">
              We specialize in building customized digital solutions that align
              with your business goals.
            </p>
          </div>
        </div>

        {/* Story Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {stories.map((story) => (
            <div
              key={story.label}
              data-success-card
              className="group overflow-hidden rounded-2xl bg-white"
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
                  />
                  <span
                    className="font-serif text-[#1a1a1a]"
                    style={{
                      fontSize: "48px",
                      lineHeight: "52.8px",
                      letterSpacing: "-0.544px",
                    }}
                  >
                    {story.metric}
                  </span>
                </div>

                {/* Label */}
                <p className="mb-6 font-mono text-sm uppercase tracking-wider text-[#1a1a1a]/60">
                  {story.label}
                </p>

                {/* CTA Button */}
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 px-6 py-3 font-mono text-sm font-medium uppercase tracking-wider text-[#1a1a1a] transition-colors hover:bg-black/5"
                >
                  Contact Us
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#c9685f]">
                    <Image
                      src="/images/button-arrow.svg"
                      alt=""
                      width={14}
                      height={14}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StoryCard {
  stat: string;
  description: string;
  image: string;
}

const stories: StoryCard[] = [
  {
    stat: "87%",
    description: "Longer average Session Duration",
    image: "/images/portfolio-image-2.webp",
  },
  {
    stat: "7890.1234x",
    description: "Increase in demo Requests",
    image: "/images/portfolio-image-4.webp",
  },
];

export function SuccessStories() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current;

    if (!section || !heading || !cards) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heading,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      const cardElements = cards.querySelectorAll("[data-story-card]");
      gsap.fromTo(
        cardElements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.2,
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
    <section
      ref={sectionRef}
      className="bg-[#1c1c1c]"
      style={{ paddingTop: 112, paddingBottom: 112 }}
    >
      <div
        className="mx-auto"
        style={{ maxWidth: 1280, paddingLeft: 24, paddingRight: 24 }}
      >
        {/* Heading */}
        <h2
          ref={headingRef}
          className="mb-16 max-w-[700px] font-serif text-white"
          style={{
            fontFamily: "var(--font-instrument-serif), Georgia, serif",
            fontSize: "clamp(36px, 4vw, 48px)",
            lineHeight: "1.1",
          }}
        >
          Success Stories That Define Our Cloud Impact
        </h2>

        {/* Story Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {stories.map((story) => (
            <div
              key={story.stat}
              data-story-card=""
              className="overflow-hidden rounded-[20px] bg-white/[0.05] border border-white/10"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={story.image}
                  alt={`${story.stat} ${story.description}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <p
                  className="mb-2 font-serif text-white"
                  style={{
                    fontFamily:
                      "var(--font-instrument-serif), Georgia, serif",
                    fontSize: "clamp(36px, 4vw, 56px)",
                    lineHeight: 1.1,
                  }}
                >
                  {story.stat}
                </p>
                <p className="mb-8 font-mono text-sm uppercase tracking-wider text-white/60">
                  {story.description}
                </p>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-serif text-sm text-black transition-opacity hover:opacity-90"
                >
                  Get Started
                  <span
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full"
                    style={{ backgroundColor: "#c9685f" }}
                  >
                    <Image
                      src="/images/button-arrow.svg"
                      alt=""
                      width={12}
                      height={12}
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

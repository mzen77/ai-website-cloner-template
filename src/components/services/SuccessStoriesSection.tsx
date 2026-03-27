"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SuccessStory {
  image: string;
  icon: string;
  iconPosition: "bottom" | "top";
  stat: number;
  suffix: string;
  label: string;
}

const stories: SuccessStory[] = [
  {
    image: "/images/success-image-1.webp",
    icon: "/images/success-icon-2.svg",
    iconPosition: "bottom",
    stat: 78,
    suffix: "%",
    label: "Longer average Session Duration",
  },
  {
    image: "/images/success-image-2.webp",
    icon: "/images/success-icon-1.svg",
    iconPosition: "top",
    stat: 78,
    suffix: "x",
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
    <span
      className="font-serif"
      style={{
        fontSize: 60,
        lineHeight: "60px",
      }}
    >
      {count}
      {suffix}
    </span>
  );
}

function SuccessCard({
  story,
  shouldAnimate,
}: {
  story: SuccessStory;
  shouldAnimate: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-[10px]">
      {/* Background image */}
      <Image
        src={story.image}
        alt={story.label}
        width={624}
        height={749}
        className="h-auto w-full object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />

      {/* Text overlay */}
      <div
        className="absolute inset-0 flex flex-col justify-between p-[32px]"
        style={{ alignItems: "flex-start" }}
      >
        {/* Top area */}
        {story.iconPosition === "top" ? (
          <Image
            src={story.icon}
            alt=""
            width={80}
            height={80}
            aria-hidden="true"
          />
        ) : (
          <div />
        )}

        {/* Bottom area */}
        <div className="flex w-full items-end justify-between">
          {/* Counter + label */}
          <div className="flex flex-col gap-[8px]">
            <div className="text-white">
              <AnimatedCounter
                target={story.stat}
                suffix={story.suffix}
                shouldAnimate={shouldAnimate}
              />
            </div>
            <div
              className="font-mono uppercase text-white"
              style={{
                fontSize: 16,
                lineHeight: "20.8px",
                letterSpacing: "-0.544px",
              }}
            >
              {story.label}
            </div>
          </div>

          {/* Right side: arrow + icon (if bottom) */}
          <div className="flex flex-col items-end gap-[16px]">
            {story.iconPosition === "bottom" && (
              <Image
                src={story.icon}
                alt=""
                width={80}
                height={80}
                aria-hidden="true"
              />
            )}
            <Link
              href="/contact-us"
              className="flex items-center justify-center overflow-hidden rounded-full bg-accent"
              style={{ width: 40, height: 40 }}
            >
              <Image
                src="/images/button-arrow.svg"
                alt=""
                width={20}
                height={20}
                className="invert"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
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
      style={{ paddingTop: 120, paddingBottom: 120 }}
    >
      <div className="mx-auto max-w-[1310px] px-[15px]">
        {/* Header - split layout */}
        <div
          ref={headerRef}
          className="mb-[64px] flex items-end justify-between gap-[24px]"
        >
          {/* Left side */}
          <div
            className="flex max-w-[488px] flex-col items-start gap-[16px]"
          >
            {/* Section label */}
            <div className="flex items-center gap-[12px]">
              <span className="inline-block h-[6px] w-[6px] rounded-full bg-black" />
              <span
                className="font-mono"
                style={{ fontSize: 20, lineHeight: "26px" }}
              >
                Success Stories
              </span>
            </div>

            {/* Title */}
            <h2
              className="font-serif"
              style={{
                fontSize: 48,
                fontWeight: 400,
                lineHeight: "52.8px",
                letterSpacing: "-0.544px",
              }}
            >
              Success Stories That Define Our Cloud Impact
            </h2>
          </div>

          {/* Right side */}
          <div className="max-w-[480px]">
            <p
              className="font-mono uppercase text-[#595959]"
              style={{
                fontSize: 16,
                lineHeight: "22.4px",
                letterSpacing: "-0.544px",
              }}
            >
              We specialize in building customized digital solutions that align
              with your business goals.
            </p>
          </div>
        </div>

        {/* Story Cards - 2 column grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-[32px] md:grid-cols-2"
        >
          {stories.map((story) => (
            <div key={story.label} data-success-card="">
              <SuccessCard story={story} shouldAnimate={shouldAnimate} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

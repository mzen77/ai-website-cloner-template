"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HEADING_TEXT =
  "We believe that every business deserves solutions as unique as its vision. From bold startups to established enterprises, we craft technology-driven strategies and tailored platforms that grow with you.";

const QUOTE_TEXT =
  "\u201CThe level of detail and professionalism was outstanding. They didn\u2019t just deliver a website; they delivered a full digital Our solution that transformed our customer experience.\u201D";

function StarIcon() {
  return (
    <Image
      src="/images/star-icon.svg"
      alt="Star"
      width={21}
      height={20}
      className="inline-block"
    />
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Word-by-word reveal animation for the heading
      const headingEl = headingRef.current;
      if (headingEl) {
        const words = headingEl.querySelectorAll<HTMLSpanElement>(".word");
        gsap.set(words, { opacity: 0.15, y: 8 });
        gsap.to(words, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.04,
          scrollTrigger: {
            trigger: headingEl,
            start: "top 80%",
            end: "bottom 40%",
            scrub: 1,
          },
        });
      }

      // Cards slide-up with stagger
      const cardsEl = cardsRef.current;
      if (cardsEl) {
        const cards = cardsEl.querySelectorAll<HTMLDivElement>(".about-card");
        gsap.set(cards, { opacity: 0, y: 48 });
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsEl,
            start: "top 80%",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headingWords = HEADING_TEXT.split(" ");

  return (
    <section
      ref={sectionRef}
      className="py-[120px]"
      style={{ background: "transparent" }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Two-column grid: left = label + heading + button, right = cards */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Left column */}
          <div className="flex flex-col gap-8">
            {/* Section label */}
            <div className="flex items-center gap-2">
              <span
                className="inline-block size-2 rounded-full"
                style={{ backgroundColor: "#c9685f" }}
              />
              <span
                className="font-mono text-sm uppercase tracking-wide"
                style={{ fontSize: 14 }}
              >
                About Us
              </span>
            </div>

            {/* Main heading with word-by-word reveal */}
            <h1
              ref={headingRef}
              data-fade-heading=""
              className="font-serif"
              style={{
                fontSize: 40,
                fontWeight: 400,
                lineHeight: "52px",
                letterSpacing: "-0.544px",
                color: "black",
              }}
            >
              {headingWords.map((word, i) => (
                <span key={i} className="word inline-block">
                  {word}
                  {i < headingWords.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </h1>

            {/* Learn More button - dark variant */}
            <div>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "black" }}
              >
                Learn More
                <span
                  className="inline-flex size-5 items-center justify-center rounded-full"
                  style={{ backgroundColor: "#c9685f" }}
                >
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 9L9 1M9 1H2M9 1V8"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          {/* Right column: cards */}
          <div ref={cardsRef} className="flex flex-col gap-6">
            {/* Card 1: Testimonial */}
            <div
              className="about-card flex flex-col gap-5 rounded-[10px] bg-white p-6"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>

              {/* Quote */}
              <p
                className="font-serif"
                style={{
                  fontSize: 24,
                  lineHeight: "36px",
                  letterSpacing: "-0.544px",
                  color: "#595959",
                }}
              >
                {QUOTE_TEXT}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <Image
                  src="/images/author-image.webp"
                  alt="Michael Anderson"
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium text-black">
                    Michael Anderson
                  </p>
                  <p className="text-xs" style={{ color: "#595959" }}>
                    Founder &amp; CEO
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Profile + Image */}
            <div
              className="about-card flex flex-col gap-4 overflow-hidden rounded-[10px] bg-white p-6"
            >
              {/* Top: name + role + arrow */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-medium text-black">
                    William Johnson
                  </p>
                  <p className="text-sm" style={{ color: "#595959" }}>
                    Operations Manager
                  </p>
                </div>
                <Image
                  src="/images/about-card-arrow.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </div>

              {/* Bottom: full-width image */}
              <div className="overflow-hidden rounded-lg">
                <Image
                  src="/images/about-card-image.webp"
                  alt="William Johnson"
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

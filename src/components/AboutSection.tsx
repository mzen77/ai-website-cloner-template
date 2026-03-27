"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const ABOUT_TEXT =
  "We believe that every business deserves solutions as unique as its vision. Founded with a mission to simplify digital transformation we specialize in creating customized strategies intuitive designs and scalable technologies that empower.";

function splitTextIntoLetters(text: string) {
  const words = text.split(" ");
  return words.map((word) => ({
    word,
    letters: word.split(""),
  }));
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<HTMLSpanElement[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  const words = splitTextIntoLetters(ABOUT_TEXT);
  const totalLetters = ABOUT_TEXT.replace(/ /g, "").length;

  const registerLetterRef = useCallback(
    (el: HTMLSpanElement | null, index: number) => {
      if (el) {
        letterRefs.current[index] = el;
      }
    },
    []
  );

  // Intersection observer for fade-in elements
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Scroll-based letter opacity animation
  useEffect(() => {
    const handleScroll = () => {
      const container = textContainerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = windowHeight * 0.6;
      const end = windowHeight * 0.5;
      const progress = Math.max(
        0,
        Math.min(1, (start - rect.top) / (start - end + rect.height))
      );

      letterRefs.current.forEach((letterEl, i) => {
        if (!letterEl) return;
        const letterProgress = i / totalLetters;
        letterEl.style.opacity = letterProgress < progress ? "1" : "0.4";
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Run once on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, [totalLetters]);

  let letterIndex = 0;

  return (
    <section
      ref={sectionRef}
      className="py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Top part: Label + Animated Text + Button */}
        <div className="mb-16">
          {/* Section Label */}
          <div
            className={cn(
              "mb-10 flex items-center gap-3 transition-opacity duration-700",
              isVisible ? "opacity-100" : "opacity-0"
            )}
          >
            <span className="block h-2 w-2 rounded-full bg-black" />
            <span className="font-mono text-xs uppercase tracking-[1px]">
              About Us
            </span>
          </div>

          {/* Animated Text */}
          <div ref={textContainerRef} className="max-w-[921px]">
            <p
              className="font-sans text-[40px] font-normal leading-[52px] text-black"
              style={{ letterSpacing: "-0.544px" }}
            >
              {words.map((wordObj, wordIdx) => {
                const wordSpan = (
                  <span key={wordIdx} className="inline-block">
                    {wordObj.letters.map((letter) => {
                      const currentIndex = letterIndex++;
                      return (
                        <span
                          key={currentIndex}
                          ref={(el) => registerLetterRef(el, currentIndex)}
                          className="inline-block transition-opacity duration-100"
                          style={{ opacity: 0.4 }}
                        >
                          {letter}
                        </span>
                      );
                    })}
                  </span>
                );

                // Add a space after each word except the last
                if (wordIdx < words.length - 1) {
                  return (
                    <span key={`w-${wordIdx}`}>
                      {wordSpan}
                      <span className="inline-block">&nbsp;</span>
                    </span>
                  );
                }
                return wordSpan;
              })}
            </p>
          </div>

          {/* Learn More Button */}
          <div
            className={cn(
              "mt-10 transition-opacity duration-700 delay-300",
              isVisible ? "opacity-100" : "opacity-0"
            )}
          >
            <button
              className="group flex items-center gap-3 rounded-full border-2 border-black bg-transparent px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white"
            >
              <span>Learn More</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c0392b]">
                <Image
                  src="/images/button-arrow.svg"
                  alt=""
                  width={14}
                  height={14}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Cards */}
        <div
          className={cn(
            "flex flex-col gap-6 md:flex-row transition-opacity duration-700 delay-500",
            isVisible ? "opacity-100" : "opacity-0"
          )}
        >
          {/* Card 1: Testimonial */}
          <div className="relative flex max-w-[464px] flex-col justify-between rounded-[10px] bg-white p-8">
            {/* Plus icon top-right */}
            <div className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-gray-200">
              <Image
                src="/images/plus-icon.svg"
                alt=""
                width={16}
                height={16}
              />
            </div>

            {/* Stars */}
            <div className="mb-6 flex gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <Image
                  key={i}
                  src="/images/star-icon.svg"
                  alt="Star"
                  width={21}
                  height={20}
                />
              ))}
            </div>

            {/* Quote */}
            <p
              className="mb-8 font-sans text-base leading-6 text-black"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              &ldquo;The level of detail and professionalism was outstanding.
              They didn&apos;t just deliver a website; they delivered a full
              digital Our solution that transformed our customer
              experience.&rdquo;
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
                <p className="text-xs text-gray-500">Founder &amp; CEO</p>
              </div>
            </div>
          </div>

          {/* Card 2: Image Card */}
          <div className="relative flex max-w-[464px] flex-col justify-between rounded-[10px] bg-white p-8">
            {/* Arrow link top-right */}
            <div className="absolute right-6 top-6">
              <Image
                src="/images/about-card-arrow.svg"
                alt=""
                width={18}
                height={18}
              />
            </div>

            {/* Top: Name and role */}
            <div className="mb-12">
              <p className="text-sm font-medium text-black">William Johnson</p>
              <p className="text-xs text-gray-500">Operations Manager</p>
            </div>

            {/* Bottom: Image */}
            <div className="overflow-hidden rounded-lg">
              <Image
                src="/images/about-card-image.webp"
                alt="William Johnson"
                width={374}
                height={335}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

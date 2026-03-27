"use client";

import { useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

const STATS = [
  { number: "30+", label: "Projects Completed", step: 1 },
  { number: "500+", label: "Projects Completed", step: 2 },
  { number: "20+", label: "Projects Completed", step: 3 },
  { number: "50+", label: "Projects Completed", step: 4 },
] as const;

const ANIMATED_TEXT =
  "Your Ides brought to life with clear strategy creative design and flawless execution rooted in transparency";

export function StatusSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);

  const setLetterRef = useCallback(
    (index: number) => (el: HTMLSpanElement | null) => {
      if (el) {
        lettersRef.current[index] = el;
      }
    },
    []
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    function handleScroll() {
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate scroll progress through the text area (top portion of section)
      const textAreaHeight = windowHeight * 1.2;
      const scrollStart = rect.top - windowHeight * 0.8;
      const scrollEnd = scrollStart + textAreaHeight;
      const rawProgress = (0 - scrollStart) / (scrollEnd - scrollStart);
      const progress = Math.max(0, Math.min(1, rawProgress));

      const letters = lettersRef.current;
      const total = letters.length;

      for (let i = 0; i < total; i++) {
        const letter = letters[i];
        if (!letter) continue;

        const letterProgress = i / total;
        const revealAt = letterProgress;
        const letterOpacity =
          progress > revealAt
            ? Math.min(1, 0.4 + ((progress - revealAt) / (1 / total)) * 0.6)
            : 0.4;

        letter.style.opacity = String(letterOpacity);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Split text into words, then letters, preserving spaces
  const words = ANIMATED_TEXT.split(" ");
  let letterIndex = 0;

  return (
    <section
      ref={sectionRef}
      className="relative bg-black py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section Label */}
        <div className="flex items-center justify-center gap-2 mb-16">
          <span className="block h-1.5 w-1.5 rounded-full bg-white" />
          <span className="font-mono text-xs uppercase tracking-[1px] text-white">
            Success In Status
          </span>
        </div>

        {/* Animated Scroll Text */}
        <div className="mx-auto max-w-[710px] mb-32">
          <p
            className="font-sans text-center text-white"
            style={{
              fontSize: "48px",
              fontWeight: 400,
              lineHeight: "52.8px",
              letterSpacing: "-0.544px",
            }}
          >
            {words.map((word, wordIdx) => {
              const wordLetters = word.split("").map((char, charIdx) => {
                const currentIdx = letterIndex++;
                return (
                  <span
                    key={`${wordIdx}-${charIdx}`}
                    ref={setLetterRef(currentIdx)}
                    className="transition-opacity duration-75"
                    style={{ opacity: 0.4 }}
                  >
                    {char}
                  </span>
                );
              });

              // Add space after word (except last)
              if (wordIdx < words.length - 1) {
                letterIndex++; // count the space
                return (
                  <span key={`word-${wordIdx}`}>
                    {wordLetters}
                    <span
                      ref={setLetterRef(letterIndex - 1)}
                      style={{ opacity: 0.4 }}
                    >
                      {" "}
                    </span>
                  </span>
                );
              }

              return (
                <span key={`word-${wordIdx}`}>{wordLetters}</span>
              );
            })}
          </p>
        </div>

        {/* Stats with Step Timeline */}
        <div className="relative">
          {/* Left Timeline */}
          <div className="absolute left-0 top-0 bottom-0 hidden lg:flex flex-col items-center w-32">
            {STATS.map((stat, idx) => (
              <div
                key={stat.step}
                className="flex flex-col items-center flex-1"
              >
                {/* Dashed line above */}
                {idx === 0 && (
                  <div className="flex-1 w-px border-l border-dashed border-white/20" />
                )}

                {/* Step Label */}
                <div className="flex items-center gap-3 py-4">
                  <div className="flex flex-col items-center gap-1">
                    <div className="h-px w-4 bg-white/40" />
                    <div className="h-px w-4 bg-white/40" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[1px] text-white/50 whitespace-nowrap">
                    Step - {String(stat.step).padStart(2, "0")}
                  </span>
                </div>

                {/* Dashed line below */}
                <div className="flex-1 w-px border-l border-dashed border-white/20" />
              </div>
            ))}
          </div>

          {/* Stats Grid */}
          <div className="flex flex-col items-center gap-32 lg:gap-48">
            {STATS.map((stat) => (
              <div key={stat.step} className="flex flex-col items-center">
                {/* Number with gradient */}
                <span
                  className="font-sans text-center"
                  style={{
                    fontSize: "120px",
                    fontWeight: 400,
                    lineHeight: 1,
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,1) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.number}
                </span>

                {/* Label */}
                <span className="mt-4 font-mono text-xs uppercase tracking-[1px] text-[#aaaaaa]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

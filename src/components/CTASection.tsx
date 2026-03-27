"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
      );

      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.3"
      );

      tl.fromTo(
        descriptionRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        "-=0.4"
      );

      tl.fromTo(
        buttonRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.2"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-cover bg-center"
      style={{
        backgroundImage: "url(/images/cta-bg.webp)",
        padding: "112px 0",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <div
          className="rounded-[20px] bg-cover bg-center px-10 py-16 md:px-16 md:py-20"
          style={{
            backgroundImage: "url(/images/cta-bg-2.webp)",
          }}
        >
          {/* Section label */}
          <div ref={labelRef} className="mb-6 flex items-center gap-2">
            <span
              className="inline-block size-2 rounded-full"
              style={{ backgroundColor: "#c9685f" }}
            />
            <span
              className={cn(
                "font-mono text-[14px] uppercase tracking-wider text-white"
              )}
            >
              Get Started
            </span>
          </div>

          {/* Heading */}
          <h1
            ref={headingRef}
            className="mb-6 max-w-[600px] font-serif text-white"
            style={{
              fontSize: "48px",
              lineHeight: "52.8px",
            }}
          >
            We&apos;re overjoyed to design your next masterpiece
          </h1>

          {/* Description */}
          <p
            ref={descriptionRef}
            className="mb-10 max-w-[470px] font-mono text-[16px] uppercase leading-relaxed text-white"
          >
            Cloudify focuses on what truly matters—user needs, business goals,
            and delivering results that speak for themselves.
          </p>

          {/* Button */}
          <div ref={buttonRef}>
            <Link
              href="/contact-us"
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-6 py-3",
                "bg-white text-sm font-medium uppercase tracking-wider transition-opacity hover:opacity-90"
              )}
              style={{ color: "#1a1a1a" }}
            >
              Star your project
              <span
                className="inline-flex size-6 items-center justify-center rounded-full"
                style={{ backgroundColor: "#c9685f" }}
              >
                <ArrowUpRight className="size-3.5 text-white" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

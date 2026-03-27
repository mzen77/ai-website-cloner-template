"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { Star } from "lucide-react";

export function AboutHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.3 }
      );

      gsap.fromTo(
        starsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 0.6 }
      );

      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: 0.8 }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#1c1c1c] pt-40 pb-24 md:pt-48 md:pb-32"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section label */}
        <div className="mb-6 flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-accent" />
          <span className="font-mono text-[14px] uppercase tracking-wider text-white/60">
            About Us
          </span>
        </div>

        {/* Heading */}
        <h1
          ref={headingRef}
          className="mb-16 max-w-3xl font-serif text-white"
          style={{
            fontSize: "72px",
            lineHeight: "79.2px",
            letterSpacing: "-0.544px",
            opacity: 0,
          }}
        >
          Build Customized Solutions Business
        </h1>

        {/* Stars row */}
        <div
          ref={starsRef}
          className="mb-8 flex items-center gap-1"
          style={{ opacity: 0 }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="size-5 fill-[#c9685f] text-[#c9685f]"
            />
          ))}
        </div>

        {/* Testimonial */}
        <div
          ref={quoteRef}
          className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          style={{ opacity: 0 }}
        >
          <div className="max-w-xl">
            <p className="mb-6 font-serif text-2xl leading-relaxed text-white/90 md:text-3xl">
              &ldquo;Rendani completely transformed the way we operate...streamlined our workflow&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Image
              src="/images/author-image-2.webp"
              alt="Matthew Rogers"
              width={56}
              height={56}
              className="size-14 rounded-full object-cover"
            />
            <div>
              <p className="font-serif text-lg text-white">Matthew Rogers</p>
              <p className="font-mono text-xs uppercase tracking-wider text-white/50">
                Product Manager
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

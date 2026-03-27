"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";

export function ServicesHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );

      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        "-=0.4"
      );

      tl.fromTo(
        btnRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      );

      tl.fromTo(
        imagesRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.3"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white"
      style={{ paddingTop: 200, paddingBottom: 112 }}
    >
      <div className="mx-auto max-w-[1310px] px-[15px]">
        {/* Title Box - centered */}
        <div
          className="mx-auto mb-[64px] flex max-w-[734px] flex-col items-center justify-center gap-[16px]"
        >
          {/* Title */}
          <div className="max-w-[721px]">
            <h2
              ref={headingRef}
              className="text-center font-serif"
              style={{
                fontSize: 72,
                fontWeight: 400,
                lineHeight: "79.2px",
                letterSpacing: "-0.544px",
                opacity: 0,
              }}
            >
              Building Solutions for Modern Businesses
            </h2>
          </div>

          {/* Description */}
          <p
            ref={descRef}
            className="text-center font-mono uppercase text-[#595959]"
            style={{
              fontSize: 16,
              lineHeight: "22.4px",
              letterSpacing: "-0.544px",
              opacity: 0,
            }}
          >
            We specialize in crafting customized digital solutions that align
            perfectly with your business goals. By combining strategy creativity
            and technology
          </p>

          {/* Book a Call Button */}
          <div ref={btnRef} className="mt-[16px]" style={{ opacity: 0 }}>
            <Link
              href="/contact-us"
              className="group inline-flex items-center gap-[10px] rounded-[80px] border-[0.5px] border-black/30 py-[8px] pr-[8px] pl-[24px] font-mono text-[16px] uppercase leading-[24px] text-black transition-all duration-300 hover:bg-black hover:text-white"
            >
              <span className="overflow-hidden" style={{ height: 24 }}>
                Book a call
              </span>
              <span
                className="flex items-center justify-center overflow-hidden rounded-[20px]"
                style={{ width: 40, height: 32 }}
              >
                <Image
                  src="/images/button-image.svg"
                  alt=""
                  width={40}
                  height={32}
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </div>

        {/* Hero Images */}
        <div
          ref={imagesRef}
          className="flex items-end gap-[32px]"
          style={{ opacity: 0 }}
        >
          {/* Image 1 - offset higher with margin-bottom */}
          <div
            className="flex-1 overflow-hidden rounded-[10px]"
            style={{ marginBottom: 120 }}
          >
            <Image
              src="/images/services-hero-image-1.webp"
              alt="Modern business solutions"
              width={624}
              height={749}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Image 2 - sits at bottom */}
          <div className="flex-1 overflow-hidden rounded-[10px]">
            <Image
              src="/images/services-hero-image-2.webp"
              alt="Digital transformation"
              width={624}
              height={749}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

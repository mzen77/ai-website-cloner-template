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
      className="bg-[#eae4dc]"
      style={{ paddingTop: 180, paddingBottom: 112 }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Title */}
        <h1
          ref={headingRef}
          className="mb-6 max-w-[700px] font-serif"
          style={{
            fontSize: "clamp(48px, 5.5vw, 80px)",
            lineHeight: "1.1",
            opacity: 0,
          }}
        >
          Building Solutions for Modern Businesses
        </h1>

        {/* Description */}
        <p
          ref={descRef}
          className="mb-10 max-w-[520px] font-mono text-[12px] uppercase leading-[1.73] tracking-[1px] text-black/60"
          style={{ opacity: 0 }}
        >
          We specialize in crafting customized digital solutions that align
          perfectly with your business goals. By combining strategy creativity
          and technology
        </p>

        {/* Book a Call Button */}
        <div ref={btnRef} style={{ opacity: 0 }}>
          <Link
            href="/contact-us"
            className="group inline-flex items-center gap-2 rounded-[80px] border-2 border-black px-6 py-3 font-mono text-[12px] uppercase tracking-[1px] text-black transition-all duration-300 hover:bg-black hover:text-white"
          >
            Book a call
            <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#c9685f] transition-transform duration-300 group-hover:rotate-45">
              <Image
                src="/images/button-image.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>

        {/* Hero Images */}
        <div
          ref={imagesRef}
          className="mt-16 flex gap-6"
          style={{ opacity: 0 }}
        >
          <div className="relative w-[60%] overflow-hidden rounded-[10px]">
            <Image
              src="/images/services-hero-image-1.webp"
              alt="Modern business solutions"
              width={740}
              height={440}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
              priority
            />
          </div>
          <div className="relative w-[40%] overflow-hidden rounded-[10px]">
            <Image
              src="/images/services-hero-image-2.webp"
              alt="Digital transformation"
              width={480}
              height={440}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

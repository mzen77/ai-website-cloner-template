"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";

export function ServicesHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-cover bg-center"
      style={{
        backgroundImage: "url(/images/hero-bg.webp)",
        paddingTop: 180,
        paddingBottom: 112,
      }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <h1
          ref={headingRef}
          className="mb-6 max-w-[720px] font-serif text-white"
          style={{
            fontSize: "clamp(40px, 5vw, 64px)",
            lineHeight: 1.1,
            opacity: 0,
          }}
        >
          Building Solutions for Modern Businesses
        </h1>

        <p
          ref={descRef}
          className="mb-10 max-w-[520px] font-mono text-[16px] uppercase leading-relaxed text-white/80"
          style={{ opacity: 0 }}
        >
          We specialize in crafting customized digital solutions that align
          perfectly with your business goals.
        </p>

        <div ref={btnRef} style={{ opacity: 0 }}>
          <Link
            href="/contact-us"
            className="primary-button"
          >
            Book a call
            <span className="icon-box">
              <Image
                src="/images/button-arrow.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

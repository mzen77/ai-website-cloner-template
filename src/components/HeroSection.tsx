"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const heading1Ref = useRef<HTMLHeadingElement>(null);
  const heading2Ref = useRef<HTMLHeadingElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const h1a = heading1Ref.current;
    const h1b = heading2Ref.current;
    const bottomRow = bottomRowRef.current;

    if (!section || !h1a || !h1b || !bottomRow) return;

    const ctx = gsap.context(() => {
      // Heading stagger animation
      gsap.fromTo(
        [h1a, h1b],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        }
      );

      // Bottom row fade up after headings
      gsap.fromTo(
        bottomRow,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="h-[880px] bg-white max-md:h-auto max-md:min-h-[600px]"
    >
      <div
        className="hero-inner-wrapp mx-auto bg-cover bg-center pt-[480px] max-md:pt-[300px]"
        style={{
          backgroundImage: "url(/images/hero-bg.webp)",
          borderRadius: "20px",
          width: "calc(100% - 24px)",
        }}
      >
        <div className="container">
          {/* Headings */}
          <h1
            ref={heading1Ref}
            className="font-serif text-[80px] font-normal leading-[88px] text-white max-lg:text-[56px] max-lg:leading-[64px] max-md:text-[40px] max-md:leading-[48px]"
            style={{ opacity: 0 }}
          >
            Build Scale and Secure Your
          </h1>
          <h1
            ref={heading2Ref}
            className="font-serif text-[80px] font-normal leading-[88px] text-white max-lg:text-[56px] max-lg:leading-[64px] max-md:text-[40px] max-md:leading-[48px]"
            style={{ opacity: 0 }}
          >
            Cloud—Without Complexity
          </h1>

          {/* Bottom row: button + description */}
          <div
            ref={bottomRowRef}
            className="mt-8 flex items-end justify-between gap-6 pb-10 max-md:flex-col max-md:items-start"
            style={{ opacity: 0 }}
          >
            <Link href="/contact-us" className="primary-button">
              <span>Get Started</span>
              <span className="icon-box">
                <Image
                  src="/images/button-arrow.svg"
                  alt=""
                  width={20}
                  height={20}
                />
              </span>
            </Link>

            <p className="max-w-[470px] font-mono text-[16px] uppercase leading-[1.5] tracking-[-0.544px] text-white">
              Cloudify helps businesses manage, optimize, and scale their cloud
              infrastructure effortlessly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

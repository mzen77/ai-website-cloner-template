"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const customerIcons = [
  "/images/customers-icon-1.svg",
  "/images/customers-icon-2.svg",
  "/images/customers-icon-3.svg",
  "/images/customers-icon-4.svg",
  "/images/customers-icon-5.svg",
  "/images/customers-icon-6.svg",
];

export function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll("[data-trust-card]");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Heading */}
        <div ref={headingRef} className="mb-16 text-center">
          <div className="mb-6 flex items-center justify-center gap-2">
            <span className="inline-block size-2 rounded-full bg-accent" />
            <span className="font-mono text-[14px] uppercase tracking-wider text-[#595959]">
              Trusted Partners
            </span>
          </div>
          <h2
            className="mx-auto max-w-lg font-serif"
            style={{
              fontSize: "48px",
              lineHeight: "52.8px",
              letterSpacing: "-0.544px",
            }}
          >
            Trusted by 3,000+ happy customers
          </h2>
        </div>

        {/* Customer icons grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6"
        >
          {customerIcons.map((icon, index) => (
            <div
              key={index}
              data-trust-card
              className="flex items-center justify-center rounded-2xl border border-black/5 bg-page p-8"
            >
              <Image
                src={icon}
                alt={`Customer ${index + 1}`}
                width={80}
                height={40}
                className="h-10 w-auto opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

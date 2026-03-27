"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  name: string;
  role: string;
  date: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Daniela Harrison",
    role: "Course Participant",
    date: "10 / 2025",
    quote:
      "Rendani Services transformed our workflow completely. Their team is professional, dedicated, and delivered results beyond our expectations. The programs provided were insightful and practical. We saw immediate improvement.",
    image: "/images/testimonials-image-1.webp",
  },
  {
    name: "William Thomson",
    role: "Analyst Student",
    date: "10 / 2025",
    quote:
      "We needed a unique platform tailored to our business model. Rendani delivered exactly that. The communication, creativity, and technical expertise were exceptional.",
    image: "/images/testimonials-image-2.webp",
  },
  {
    name: "Michael Johnson",
    role: "Science Student",
    date: "10 / 2025",
    quote:
      "Rendani Services transformed our workflow completely. Their team is professional, dedicated, and delivered results beyond our expectations. The programs provided were insightful and practical. We saw immediate improvement.",
    image: "/images/testimonials-image-3.webp",
  },
  {
    name: "Grace Mitchell",
    role: "Engineering Student",
    date: "10 / 2025",
    quote:
      "Rendani Services transformed our workflow completely. Their team is professional, dedicated, and delivered results beyond our expectations. The programs provided were insightful and practical. We saw immediate improvement.",
    image: "/images/testimonials-image-4.webp",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const detailRef = useRef<HTMLDivElement>(null);

  const activeTestimonial = testimonials[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(section, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(
        cardsRef.current.filter(Boolean),
        {
          opacity: 0,
          x: -30,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const detail = detailRef.current;
    if (!detail) return;

    gsap.fromTo(
      detail,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: "power1.out" }
    );
  }, [activeIndex]);

  return (
    <section
      ref={sectionRef}
      className="py-[112px]"
      style={{ background: "transparent" }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Top area */}
        <div className="mb-16">
          <div className="mb-4 flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: "#c9685f" }}
            />
            <span
              className="font-mono text-[14px] uppercase tracking-wider"
              style={{ color: "#595959" }}
            >
              Testimonials
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <h2
              className="font-serif text-4xl leading-tight lg:text-5xl"
            >
              Trusted by Teams Who Build in the Customers Say About Cloudify
            </h2>

            <p
              className="self-end text-base leading-relaxed lg:text-lg"
              style={{ color: "#595959" }}
            >
              Our clients trust us because we consistently deliver results that
              exceed expectations. Every testimonial reflects.
            </p>
          </div>
        </div>

        {/* Content area */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Left side - testimonial cards */}
          <div className="flex flex-col gap-4">
            {testimonials.map((testimonial, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={testimonial.name}
                  ref={(el) => {
                    cardsRef.current[index] = el;
                  }}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group w-full cursor-pointer rounded-2xl border p-6 text-left transition-all duration-300",
                    isActive
                      ? "border-[#c9685f]/30 bg-[#1a1a1a] text-white"
                      : "border-[#d4d4d4] bg-white/60 hover:border-[#c9685f]/20 hover:bg-white/80"
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3
                        className="font-serif text-[32px] leading-tight"
                      >
                        {testimonial.name}
                      </h3>
                      <div className="mt-2 flex items-center gap-4">
                        <span
                          className="text-sm"
                          style={{
                            color: isActive ? "#a0a0a0" : "#595959",
                          }}
                        >
                          {testimonial.role}
                        </span>
                        <span
                          className="text-sm"
                          style={{
                            color: isActive ? "#a0a0a0" : "#595959",
                          }}
                        >
                          {testimonial.date}
                        </span>
                      </div>

                      {/* Show quote preview on card 2 (William Thomson) */}
                      {index === 1 && !isActive && (
                        <p
                          className="mt-3 line-clamp-2 text-sm leading-relaxed"
                          style={{ color: "#595959" }}
                        >
                          {testimonial.quote}
                        </p>
                      )}
                    </div>

                    {/* Card icons for card 1 (Daniela Harrison) */}
                    {index === 0 && isActive && (
                      <div className="flex items-center gap-3">
                        <Image
                          src="/images/testimonials-icon-1.svg"
                          alt="Play"
                          width={32}
                          height={32}
                          className="opacity-70 transition-opacity group-hover:opacity-100"
                        />
                        <Image
                          src="/images/testimonials-icon-2.svg"
                          alt="Expand"
                          width={32}
                          height={32}
                          className="opacity-70 transition-opacity group-hover:opacity-100"
                        />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right side - testimonial detail */}
          <div ref={detailRef} className="flex flex-col gap-6">
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src={activeTestimonial.image}
                alt={activeTestimonial.name}
                width={640}
                height={480}
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-4">
              <Image
                src="/images/testimonials-icon.svg"
                alt="Quote"
                width={40}
                height={40}
              />

              <p
                className="text-lg leading-relaxed lg:text-xl"
                style={{ color: "#1a1a1a" }}
              >
                {activeTestimonial.quote}
              </p>

              <div className="mt-2">
                <Image
                  src="/images/arrow.svg"
                  alt="Arrow"
                  width={24}
                  height={24}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

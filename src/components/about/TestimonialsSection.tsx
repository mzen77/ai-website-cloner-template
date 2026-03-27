"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  number: string;
  name: string;
  role: string;
  image: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    number: "01",
    name: "Benjamin Harris",
    role: "Ui/Ux Design",
    image: "/images/author-image-6.webp",
    quote:
      "Working with Cloudify was a game-changer. Their team understood our vision and delivered a product that exceeded every expectation we had.",
  },
  {
    number: "02",
    name: "Michael Thompson",
    role: "Web development",
    image: "/images/author-image-4.webp",
    quote:
      "The attention to detail and technical expertise is unmatched. They transformed our digital presence completely and the results speak for themselves.",
  },
  {
    number: "03",
    name: "David Anderson",
    role: "Project manager",
    image: "/images/author-image-5.webp",
    quote:
      "From concept to execution, the team delivered on time and on budget. Their collaborative approach made the entire process seamless.",
  },
];

export function AboutTestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll("[data-testimonial]");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsRef.current,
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
    <section ref={sectionRef} className="bg-[#1c1c1c] py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Heading */}
        <div ref={headingRef} className="mb-16">
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-accent" />
            <span className="font-mono text-[14px] uppercase tracking-wider text-white/60">
              Testimonials
            </span>
          </div>
          <h2
            className="max-w-xl font-serif text-white"
            style={{
              fontSize: "48px",
              lineHeight: "52.8px",
              letterSpacing: "-0.544px",
            }}
          >
            What Our Clients Are Saying
          </h2>
        </div>

        {/* Testimonial cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.number}
              data-testimonial
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
            >
              {/* Number */}
              <span className="mb-6 block font-mono text-[48px] font-light leading-none text-[#c9685f]">
                {testimonial.number}
              </span>

              {/* Quote */}
              <p className="mb-8 font-serif text-lg leading-relaxed text-white/80">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="size-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-serif text-base text-white">
                    {testimonial.name}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider text-white/50">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

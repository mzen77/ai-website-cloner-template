"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Benjamin Walker",
    role: "Marketing Director",
    image: "/images/team-image-1.webp",
  },
  {
    name: "Benjamin Walker",
    role: "Marketing Director",
    image: "/images/team-image-2.webp",
  },
  {
    name: "Benjamin Walker",
    role: "Marketing Director",
    image: "/images/team-image-3.webp",
  },
  {
    name: "Benjamin Walker",
    role: "Marketing Director",
    image: "/images/team-image-4.webp",
  },
];

export function TeamSection() {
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
        const cards = gridRef.current.querySelectorAll("[data-team-card]");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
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
    <section ref={sectionRef} className="py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Heading */}
        <div ref={headingRef} className="mb-16">
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-accent" />
            <span className="font-mono text-[14px] uppercase tracking-wider text-[#595959]">
              Our Team
            </span>
          </div>
          <h2
            className="max-w-xl font-serif"
            style={{
              fontSize: "48px",
              lineHeight: "52.8px",
              letterSpacing: "-0.544px",
            }}
          >
            Minds That Build Meaningful Experiences
          </h2>
        </div>

        {/* Team grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {teamMembers.map((member, index) => (
            <div
              key={index}
              data-team-card
              className="group overflow-hidden rounded-2xl bg-white"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl">{member.name}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#595959]">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

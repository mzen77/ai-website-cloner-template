"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ServiceCardData {
  title: string;
  description: string;
  href: string;
  icon: string;
  hoverIcon: string;
}

const services: ServiceCardData[] = [
  {
    title: "Advisory & Planning",
    description:
      "We specialize in crafting strategic plans that align with your goals, helping you navigate challenges and seize opportunities with confidence.",
    href: "/service-post/advisory-planning",
    icon: "/images/services-page-icon-1.svg",
    hoverIcon: "/images/services-page-icon-hover-1.svg",
  },
  {
    title: "Program Development",
    description:
      "End-to-end program delivery from initial concept through deployment, ensuring every phase meets the highest standards of quality.",
    href: "/service-post/program-development",
    icon: "/images/services-page-icon-2.svg",
    hoverIcon: "/images/services-page-icon-hover-2.svg",
  },
  {
    title: "Research & Analysis",
    description:
      "Data-driven insights and market research to inform smarter decisions, uncover trends, and drive sustainable growth for your business.",
    href: "/service-post/research-analysis",
    icon: "/images/services-page-icon-3.svg",
    hoverIcon: "/images/services-page-icon-hover-3.svg",
  },
  {
    title: "Support & Maintenance",
    description:
      "Reliable ongoing support to keep your systems running smoothly and securely, minimizing downtime and maximizing performance at all times.",
    href: "/service-post/support-maintenance",
    icon: "/images/services-page-icon-4.svg",
    hoverIcon: "/images/services-page-icon-hover-4.svg",
  },
  {
    title: "Visual Identity",
    description:
      "Crafting memorable brand experiences through cohesive visual design and identity systems that resonate with your target audience.",
    href: "/service-post/visual-identity",
    icon: "/images/services-page-icon-5.svg",
    hoverIcon: "/images/services-page-icon-hover-5.svg",
  },
  {
    title: "Consultation & Strategy",
    description:
      "Expert consultation to shape your digital strategy and achieve measurable business outcomes through tailored solutions.",
    href: "/service-post/consultation-strategy",
    icon: "/images/services-page-icon-6.svg",
    hoverIcon: "/images/services-page-icon-hover-6.svg",
  },
];

function ServiceCard({ service }: { service: ServiceCardData }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={service.href}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-[10px] bg-white p-8 transition-colors duration-300",
        "hover:bg-[#1c1c1c]"
      )}
      style={{ minHeight: 280 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Icon */}
      <div className="mb-6">
        <div className="relative h-[48px] w-[48px]">
          <Image
            src={service.icon}
            alt=""
            width={48}
            height={48}
            className={cn(
              "absolute inset-0 transition-opacity duration-300",
              isHovered ? "opacity-0" : "opacity-100"
            )}
            aria-hidden="true"
          />
          <Image
            src={service.hoverIcon}
            alt=""
            width={48}
            height={48}
            className={cn(
              "absolute inset-0 transition-opacity duration-300",
              isHovered ? "opacity-100" : "opacity-0"
            )}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Title */}
      <h3 className="mb-3 font-serif text-[24px] leading-tight transition-colors duration-300 group-hover:text-white">
        {service.title}
      </h3>

      {/* Description */}
      <p className="mb-6 font-mono text-[12px] uppercase leading-[1.73] tracking-[1px] text-[#888] transition-colors duration-300 group-hover:text-white/60">
        {service.description}
      </p>

      {/* Arrow */}
      <div className="mt-auto flex items-center justify-end">
        <Image
          src="/images/services-page-arrow.svg"
          alt=""
          width={15}
          height={13}
          className={cn(
            "transition-all duration-300",
            isHovered
              ? "translate-x-0 opacity-100 invert"
              : "translate-x-4 opacity-0"
          )}
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

export function ServicesGridSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current;

    if (!section || !title || !cards) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        title,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: title,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      const cardElements = cards.querySelectorAll("[data-service-card]");
      gsap.fromTo(
        cardElements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cards,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-page"
      style={{ paddingTop: 112, paddingBottom: 112 }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header */}
        <div
          ref={titleRef}
          className="mb-16 flex flex-col items-center text-center"
        >
          {/* Section label */}
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block h-[6px] w-[6px] rounded-full bg-black" />
            <span className="font-mono text-[12px] uppercase tracking-[1px]">
              Our Services
            </span>
          </div>

          {/* Title */}
          <h2
            className="max-w-[800px] font-serif"
            style={{
              fontSize: "clamp(40px, 5vw, 72px)",
              lineHeight: "1.1",
              letterSpacing: "-0.544px",
            }}
          >
            Empowering You With Reliable Service Excellence
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-[600px] font-mono text-[12px] uppercase tracking-[1px] text-[#888]">
            We provide a suite of tailored digital services designed to help
            businesses grow, innovate, and operate with confidence.
          </p>
        </div>

        {/* Cards Grid - 2 columns */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {services.map((service) => (
            <div key={service.href} data-service-card="">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

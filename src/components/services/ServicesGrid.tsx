"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
      "Strategic guidance to align technology investments with your long-term business objectives.",
    href: "/service-post/advisory-planning",
    icon: "/images/service-icon-1.svg",
    hoverIcon: "/images/service-hover-1.svg",
  },
  {
    title: "Program Development",
    description:
      "End-to-end program delivery from initial concept through deployment and beyond.",
    href: "/service-post/program-development",
    icon: "/images/service-icon-2.svg",
    hoverIcon: "/images/service-hover-3.svg",
  },
  {
    title: "Support & Maintenance",
    description:
      "Reliable ongoing support to keep your systems running smoothly and securely at all times.",
    href: "/service-post/support-maintenance",
    icon: "/images/service-icon-3.svg",
    hoverIcon: "/images/service-hover-2.svg",
  },
  {
    title: "Research & Analysis",
    description:
      "Data-driven insights and market research to inform smarter decisions and drive growth.",
    href: "/service-post/research-analysis",
    icon: "/images/service-icon-4.svg",
    hoverIcon: "/images/service-hover-4.svg",
  },
  {
    title: "Visual Identity",
    description:
      "Crafting memorable brand experiences through cohesive visual design and identity systems.",
    href: "/service-post/visual-identity",
    icon: "/images/service-icon-1.svg",
    hoverIcon: "/images/service-hover-1.svg",
  },
  {
    title: "Consultation & Strategy",
    description:
      "Expert consultation to shape your digital strategy and achieve measurable business outcomes.",
    href: "/service-post/consultation-strategy",
    icon: "/images/service-icon-2.svg",
    hoverIcon: "/images/service-hover-3.svg",
  },
];

function ServiceCard({ service }: { service: ServiceCardData }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={service.href}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-white p-8 transition-colors duration-300 hover:bg-[#1c1c1c]"
      style={{ minHeight: 280 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Icon */}
      <div className="mb-6">
        <div className="relative" style={{ width: 48, height: 48 }}>
          <Image
            src={isHovered ? service.hoverIcon : service.icon}
            alt=""
            width={48}
            height={48}
            className="transition-opacity duration-300"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Title */}
      <h3
        className="mb-3 font-serif text-2xl leading-tight transition-colors duration-300 group-hover:text-white"
        style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p className="mb-6 font-mono text-sm leading-relaxed text-[#555] transition-colors duration-300 group-hover:text-white/70">
        {service.description}
      </p>

      {/* Arrow */}
      <div className="mt-auto flex items-center justify-end">
        <Image
          src="/images/service-arrow.svg"
          alt=""
          width={15}
          height={13}
          className="transition-all duration-300 group-hover:invert"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

export function ServicesGrid() {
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
      <div
        className="mx-auto"
        style={{ maxWidth: 1280, paddingLeft: 24, paddingRight: 24 }}
      >
        {/* Header */}
        <div
          ref={titleRef}
          className="mb-16 flex flex-col gap-8 md:flex-row md:items-start md:justify-between"
        >
          <div className="md:w-1/2">
            <div className="mb-4 flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: "#c9685f" }}
              />
              <span
                className="font-mono text-sm uppercase tracking-wider"
                style={{ fontSize: 14 }}
              >
                Our Services
              </span>
            </div>
            <h2
              className="font-serif text-4xl leading-tight md:text-5xl"
              style={{
                fontFamily: "var(--font-instrument-serif), Georgia, serif",
              }}
            >
              Empowering You With Reliable Service Excellence
            </h2>
          </div>
          <div className="md:w-5/12 md:pt-12">
            <p className="text-base leading-relaxed text-[#555] md:text-lg">
              We provide a suite of tailored digital services designed to help
              businesses grow, innovate, and operate with confidence.
            </p>
          </div>
        </div>

        {/* Cards Grid — 3x2 */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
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

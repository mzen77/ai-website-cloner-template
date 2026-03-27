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
      "We begin with a deep consultation to understand your goals, challenges, and vision. Through research",
    href: "/service-post/advisory-planning",
    icon: "/images/services-page-icon-1.svg",
    hoverIcon: "/images/services-page-icon-hover-1.svg",
  },
  {
    title: "Program Development",
    description:
      "We create custom software solutions tailored to your unique business needs. From initial planning",
    href: "/service-post/program-development",
    icon: "/images/services-page-icon-2.svg",
    hoverIcon: "/images/services-page-icon-hover-2.svg",
  },
  {
    title: "Support & Maintenance",
    description:
      "We provide ongoing support and maintenance to keep your digital products running smoothly",
    href: "/service-post/support-maintenance",
    icon: "/images/services-page-icon-3.svg",
    hoverIcon: "/images/services-page-icon-hover-3.svg",
  },
  {
    title: "Research & Analysis",
    description:
      "We conduct thorough research and in-depth analysis to understand your users, market, and competitors.",
    href: "/service-post/research-analysis",
    icon: "/images/services-page-icon-4.svg",
    hoverIcon: "/images/services-page-icon-hover-4.svg",
  },
  {
    title: "Visual Identity",
    description:
      "Your brand is more than a logo\u2014it\u2019s an experience. We create cohesive visual identities that communicate",
    href: "/service-post/visual-identity",
    icon: "/images/services-page-icon-5.svg",
    hoverIcon: "/images/services-page-icon-hover-5.svg",
  },
  {
    title: "Consultation & Strategy",
    description:
      "We collaborate closely with you to define a clear roadmap for success. Through in-depth analysi",
    href: "/service-post/consultation-strategy",
    icon: "/images/services-page-icon-6.svg",
    hoverIcon: "/images/services-page-icon-hover-6.svg",
  },
];

function ServiceCard({ service }: { service: ServiceCardData }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const bg = bgRef.current;
    if (!card || !bg) return;

    const onEnter = () => {
      gsap.to(bg, { height: "100%", duration: 0.4, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(bg, { height: "0%", duration: 0.4, ease: "power2.out" });
    };

    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("mouseleave", onLeave);

    return () => {
      card.removeEventListener("mouseenter", onEnter);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card content */}
      <div
        className="relative z-10 rounded-[10px] bg-white p-[24px] transition-colors duration-300"
        style={{
          backgroundColor: isHovered ? "transparent" : "rgb(255, 255, 255)",
        }}
      >
        {/* Icon */}
        <div
          className="relative flex items-center justify-center"
          style={{ width: 48, height: 48, minHeight: 48 }}
        >
          <Image
            src={service.icon}
            alt=""
            width={48}
            height={48}
            className={`transition-opacity duration-300 ${isHovered ? "opacity-0" : "opacity-100"}`}
            aria-hidden="true"
          />
          <Image
            src={service.hoverIcon}
            alt=""
            width={48}
            height={48}
            className={`absolute inset-0 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
            aria-hidden="true"
          />
        </div>

        {/* Title */}
        <div className="mt-[16px] mb-[24px]">
          <Link
            href={service.href}
            className="font-serif transition-colors duration-300"
            style={{
              fontSize: 40,
              fontWeight: 400,
              lineHeight: "52px",
              letterSpacing: "-1px",
              color: isHovered ? "rgb(255, 255, 255)" : "rgb(0, 0, 0)",
            }}
          >
            {service.title}
          </Link>
        </div>

        {/* Description */}
        <p
          className="font-mono transition-colors duration-300"
          style={{
            fontSize: 16,
            lineHeight: "22.4px",
            color: isHovered
              ? "rgba(255, 255, 255, 0.6)"
              : "rgb(89, 89, 89)",
          }}
        >
          {service.description}
        </p>

        {/* Arrow button */}
        <Link
          href={service.href}
          className="mt-[24px] flex items-center justify-center overflow-hidden rounded-full transition-colors duration-300"
          style={{
            width: 38,
            height: 38,
            minHeight: 38,
            backgroundColor: isHovered
              ? "rgb(201, 104, 95)"
              : "rgb(193, 192, 183)",
          }}
        >
          <div
            className="relative flex items-center justify-center overflow-hidden"
            style={{ width: 15, height: 13 }}
          >
            <Image
              src="/images/services-page-arrow.svg"
              alt=""
              width={15}
              height={13}
              className={`transition-all duration-300 ${isHovered ? "invert" : ""}`}
              aria-hidden="true"
            />
          </div>
        </Link>
      </div>

      {/* Background fill (accent, animates on hover) */}
      <div
        ref={bgRef}
        className="absolute inset-x-0 bottom-0 rounded-[10px]"
        style={{
          backgroundColor: "rgb(201, 104, 95)",
          height: "0%",
        }}
      />
    </div>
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
      style={{ paddingTop: 120, paddingBottom: 120 }}
    >
      <div className="mx-auto max-w-[1310px] px-[15px]">
        {/* Header - centered */}
        <div
          ref={titleRef}
          className="mx-auto mb-[64px] flex max-w-[658px] flex-col items-center gap-[16px]"
        >
          {/* Section label */}
          <div className="flex items-center gap-[12px]">
            <span className="inline-block h-[6px] w-[6px] rounded-full bg-black" />
            <span
              className="font-mono"
              style={{ fontSize: 20, lineHeight: "26px" }}
            >
              Our Services
            </span>
          </div>

          {/* Title */}
          <h2
            className="text-center font-serif"
            style={{
              fontSize: 72,
              fontWeight: 400,
              lineHeight: "79.2px",
              letterSpacing: "-0.544px",
            }}
          >
            Empowering You With Reliable Service Excellence
          </h2>

          {/* Description */}
          <p
            className="text-center font-mono uppercase text-[#595959]"
            style={{
              fontSize: 16,
              lineHeight: "22.4px",
              letterSpacing: "-0.544px",
            }}
          >
            We provide a suite of tailored digital services designed to help
            businesses grow, innovate, and operate with confidence.
          </p>
        </div>

        {/* Cards Grid - 3 columns */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-3"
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

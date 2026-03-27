"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
  title: string;
  href: string;
  icon: string;
  hoverIcon: string;
}

const services: ServiceItem[] = [
  {
    title: "Advisory & Planning",
    href: "/service-post/advisory-planning",
    icon: "/images/service-icon-1.svg",
    hoverIcon: "/images/service-hover-1.svg",
  },
  {
    title: "Program Development",
    href: "/service-post/program-development",
    icon: "/images/service-icon-2.svg",
    hoverIcon: "/images/service-hover-3.svg",
  },
  {
    title: "Support & Maintenance",
    href: "/service-post/support-maintenance",
    icon: "/images/service-icon-3.svg",
    hoverIcon: "/images/service-hover-2.svg",
  },
  {
    title: "Research & Analysis",
    href: "/service-post/research-analysis",
    icon: "/images/service-icon-4.svg",
    hoverIcon: "/images/service-hover-4.svg",
  },
];

function ServiceCard({ service }: { service: ServiceItem }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={service.href}
      className="group flex items-center justify-between border-b border-[#d4d4d4] transition-all duration-300 ease-in-out hover:bg-[#1c1c1c] hover:text-white"
      style={{ height: 137, paddingLeft: 24, paddingRight: 24 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-6">
        <div className="relative flex-shrink-0" style={{ width: 48, height: 48 }}>
          <Image
            src={isHovered ? service.hoverIcon : service.icon}
            alt=""
            width={48}
            height={48}
            className="transition-opacity duration-300"
            aria-hidden="true"
          />
        </div>
        <span
          className="font-serif text-2xl md:text-[28px] leading-tight"
          style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}
        >
          {service.title}
        </span>
      </div>
      <div className="flex-shrink-0">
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

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current;

    if (!section || !title || !cards) return;

    const ctx = gsap.context(() => {
      gsap.from(title, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: title,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      const cardElements = cards.querySelectorAll("[data-service-card]");
      gsap.from(cardElements, {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cards,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#e6e8dd]"
      style={{ paddingTop: 112, paddingBottom: 112 }}
    >
      <div className="mx-auto" style={{ maxWidth: 1280, paddingLeft: 24, paddingRight: 24 }}>
        <div ref={titleRef} className="mb-16 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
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
              style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}
            >
              Empowering You With Reliable Service Excellence
            </h2>
          </div>
          <div className="md:w-5/12 md:pt-12">
            <p className="text-base leading-relaxed text-[#555] md:text-lg">
              We provide a suite of tailored digital services designed to help
              businesses grow, adapt, and lead in a competitive market.
            </p>
          </div>
        </div>

        <div ref={cardsRef} className="border-t border-[#d4d4d4]">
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

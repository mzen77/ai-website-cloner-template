"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Service {
  name: string;
  slug: string;
  defaultIcon: string;
  hoverIcon: string;
}

const services: Service[] = [
  {
    name: "Advisory & Planning",
    slug: "advisory-planning",
    defaultIcon: "/images/service-icon-1.svg",
    hoverIcon: "/images/service-hover-1.svg",
  },
  {
    name: "Program Development",
    slug: "program-development",
    defaultIcon: "/images/service-icon-2.svg",
    hoverIcon: "/images/service-hover-3.svg",
  },
  {
    name: "Support & Maintenance",
    slug: "support-maintenance",
    defaultIcon: "/images/service-icon-3.svg",
    hoverIcon: "/images/service-hover-2.svg",
  },
  {
    name: "Research & Analysis",
    slug: "research-analysis",
    defaultIcon: "/images/service-icon-4.svg",
    hoverIcon: "/images/service-hover-4.svg",
  },
];

function ServiceCard({ service }: { service: Service }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={`/service-post/${service.slug}`}
      className={cn(
        "flex items-center justify-between",
        "border-t border-[#d4cec6]",
        "py-8 px-0",
        "transition-all duration-300 ease-in-out",
        "group last:border-b"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left side: Icon + Name */}
      <div className="flex items-center gap-6">
        {/* Icon area */}
        <div className="relative h-12 w-12 shrink-0">
          <Image
            src={service.defaultIcon}
            alt=""
            width={48}
            height={48}
            className={cn(
              "absolute inset-0 transition-opacity duration-300 ease-in-out",
              isHovered ? "opacity-0" : "opacity-100"
            )}
          />
          <Image
            src={service.hoverIcon}
            alt=""
            width={48}
            height={48}
            className={cn(
              "absolute inset-0 transition-opacity duration-300 ease-in-out",
              isHovered ? "opacity-100" : "opacity-0"
            )}
          />
        </div>

        {/* Service name */}
        <h3 className="font-sans text-4xl font-normal text-black">
          {service.name}
        </h3>
      </div>

      {/* Right side: Arrow */}
      <div className="shrink-0">
        <Image
          src="/images/service-arrow.svg"
          alt=""
          width={24}
          height={24}
          className={cn(
            "transition-all duration-300 ease-in-out",
            isHovered
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-5"
          )}
        />
      </div>
    </a>
  );
}

export function ServicesSection() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          {/* Section label */}
          <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[1px]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-black" />
            Our Services
          </p>

          {/* Title */}
          <h2 className="max-w-[800px] font-sans text-[72px] font-normal leading-[79.2px] tracking-[-0.544px]">
            Empowering You With Reliable Service Excellence
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-[600px] font-mono text-xs uppercase tracking-[1px] text-[#888]">
            We provide a suite of tailored digital services designed to help
            businesses grow, innovate, and operate with confidence.
          </p>
        </div>

        {/* Service Cards */}
        <div>
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

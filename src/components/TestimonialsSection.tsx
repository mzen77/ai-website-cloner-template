"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Testimonial {
  role: string;
  name: string;
  date: string;
  image: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    role: "Course Participant",
    name: "Daniela Harrison",
    date: "10 / 2025",
    image: "/images/testimonials-image.webp",
    quote:
      "\u201CRendani Services transformed our workflow completely. Their team is professional, dedicated, and delivered results beyond our expectations. The programs provided were insightful and practical. We saw immediate improvement.\u201D",
  },
  {
    role: "Analyst Student",
    name: "William Thomson",
    date: "10 / 2025",
    image: "/images/testimonials-image-2.webp",
    quote:
      "\u201CWe needed a unique platform tailored to our business model. Rendani delivered exactly that. The communication, creativity, and technical expertise were exceptional.\u201D",
  },
  {
    role: "Science Student",
    name: "Michael Johnson",
    date: "10 / 2025",
    image: "/images/testimonials-image-3.webp",
    quote:
      "\u201CRendani Services transformed our workflow completely. Their team is professional, dedicated, and delivered results beyond our expectations. The programs provided were insightful and practical. We saw immediate improvement.\u201D",
  },
  {
    role: "Engineering Student",
    name: "Grace Mitchell",
    date: "10 / 2025",
    image: "/images/testimonials-image-4.webp",
    quote:
      "\u201CRendani Services transformed our workflow completely. Their team is professional, dedicated, and delivered results beyond our expectations. The programs provided were insightful and practical. We saw immediate improvement.\u201D",
  },
];

function QuoteIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/images/testimonials-icon.svg"
      alt="Quote icon"
      width={40}
      height={40}
      className={className}
    />
  );
}

function ChatIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 3C2 2.44772 2.44772 2 3 2H13C13.5523 2 14 2.44772 14 3V10C14 10.5523 13.5523 11 13 11H5L2 14V3Z"
        fill="white"
      />
    </svg>
  );
}

function ExpandArrow({ isExpanded }: { isExpanded: boolean }) {
  return (
    <div
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-full bg-[#c0392b] transition-transform duration-300",
        isExpanded && "rotate-180"
      )}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3 5L7 9L11 5"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Left side */}
          <div className="md:w-[60%]">
            <div className="mb-6 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-black" />
              <span className="font-mono text-xs uppercase tracking-[1px]">
                Testimonials
              </span>
            </div>
            <h2 className="font-sans text-4xl font-normal leading-[1.1] tracking-[-0.544px] md:text-[72px] md:leading-[79.2px]">
              Trusted by Teams Who Build in the Customers Say About Cloudify
            </h2>
          </div>

          {/* Right side */}
          <div className="flex items-end md:w-[35%]">
            <p className="font-mono text-xs uppercase leading-relaxed tracking-[1px] text-[#888]">
              Our clients trust us because we consistently deliver results that
              exceed expectations. Every testimonial reflects.
            </p>
          </div>
        </div>

        {/* Testimonial Accordion */}
        <div>
          {testimonials.map((testimonial, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                className="border-b border-[#d4cec6]"
              >
                {/* Row header */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="flex w-full cursor-pointer items-center justify-between py-6"
                >
                  {/* Left: icon circle */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c0392b]">
                    <ChatIcon />
                  </div>

                  {/* Center-left: Role */}
                  <span className="ml-6 flex-1 text-left font-sans text-xl md:text-[28px]">
                    {testimonial.role}
                  </span>

                  {/* Center-right: Name */}
                  <span className="hidden flex-1 text-left font-sans text-xl md:block md:text-[28px]">
                    {testimonial.name}
                  </span>

                  {/* Right: Expand arrow */}
                  <div className="ml-4 shrink-0">
                    <ExpandArrow isExpanded={isActive} />
                  </div>
                </button>

                {/* Expanded card */}
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="mb-6 flex flex-col gap-6 rounded-[10px] bg-[#b8705a] p-6 md:flex-row md:p-8">
                      {/* Left: Image */}
                      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg md:aspect-auto md:h-[300px] md:w-[40%]">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 40vw"
                        />
                      </div>

                      {/* Right: Content */}
                      <div className="flex flex-1 flex-col justify-center gap-4">
                        <QuoteIcon className="h-10 w-10" />
                        <span className="font-mono text-xs uppercase tracking-[1px] text-white">
                          {testimonial.date}
                        </span>
                        <p className="font-sans text-base leading-7 text-white md:text-lg md:leading-[28px]">
                          {testimonial.quote}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

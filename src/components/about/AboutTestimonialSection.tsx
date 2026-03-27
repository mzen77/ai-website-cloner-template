"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    id: "01",
    name: "Benjamin Harris",
    role: "Ui/Ux Design",
    image: "/images/author-image-6.webp",
    quote:
      "\u201CRendani completely transformed the way our business operates. Their customized approach, attention to detail, and commitment to quality helped us achieve results faster than we expected. The team understood our challenges and delivered a solution that fits perfectly with our workflow. Highly recommended!\u201D",
  },
  {
    id: "02",
    name: "Michael Thompson",
    role: "Web development",
    image: "/images/author-image-4.webp",
    quote:
      "\u201CWorking with this team was a seamless experience. They understood our vision from day one and delivered a design that exceeded our expectations in both quality and performance.\u201D",
  },
  {
    id: "03",
    name: "David Anderson",
    role: "Project manger",
    image: "/images/author-image-5.webp",
    quote:
      "\u201CFrom strategy to execution, everything was handled with professionalism. Communication was clear, timelines were met, and the outcome delivered real value to our business.\u201D",
  },
] as const;

export function AboutTestimonialSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-black py-[112px]">
      <div className="mx-auto max-w-[1310px] px-[15px]">
        {/* Title area */}
        <div className="mb-[64px]">
          {/* Section label */}
          <div className="mb-[16px] flex items-center gap-[12px]">
            <div className="size-[6px] rounded-full bg-white" />
            <div
              className="font-mono text-white"
              style={{ fontSize: "20px", lineHeight: "26px" }}
            >
              Testimonial
            </div>
          </div>

          {/* Title */}
          <h2
            className="mb-[16px] font-serif font-normal text-white"
            style={{
              fontSize: "56px",
              lineHeight: "61.6px",
              letterSpacing: "-0.544px",
            }}
          >
            What Our Clients Are Saying
          </h2>

          {/* Description */}
          <p
            className="font-mono uppercase text-[#c1c0b7]"
            style={{
              fontSize: "16px",
              lineHeight: "22.4px",
              letterSpacing: "-0.544px",
            }}
          >
            Our clients&apos; feedback drives us forward. Discover how businesses
            like yours have benefited from our customized solutions
          </p>
        </div>

        {/* Tabs + Content */}
        <div className="flex items-start justify-between gap-[64px]">
          {/* Tab menu */}
          <div className="flex w-[300px] shrink-0 flex-col gap-[35px]">
            {TESTIMONIALS.map((testimonial, index) => (
              <button
                key={testimonial.id}
                type="button"
                onClick={() => setActiveTab(index)}
                className="text-left"
              >
                <div className="flex items-center gap-[34px]">
                  {/* Author info */}
                  <div className="flex items-center gap-[24px]">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={56}
                      height={56}
                      className="size-[56px] object-cover"
                    />
                    <div>
                      <div
                        className="font-serif text-white"
                        style={{
                          fontSize: "24px",
                          lineHeight: "31.2px",
                        }}
                      >
                        {testimonial.name}
                      </div>
                      <div
                        className="font-mono uppercase text-[#c1c0b7]"
                        style={{
                          fontSize: "16px",
                          lineHeight: "22.4px",
                          letterSpacing: "-0.544px",
                        }}
                      >
                        {testimonial.role}
                      </div>
                    </div>
                  </div>

                  {/* Number */}
                  <div
                    className={cn(
                      "font-mono text-white",
                      activeTab === index ? "opacity-100" : "opacity-40"
                    )}
                    style={{
                      fontSize: "24px",
                      lineHeight: "31.2px",
                    }}
                  >
                    {testimonial.id}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Active testimonial content */}
          <div className="flex w-[788px] flex-col gap-[150px]">
            {/* Quote */}
            <p
              className="font-serif text-white"
              style={{
                fontSize: "32px",
                lineHeight: "44.8px",
                letterSpacing: "-0.544px",
              }}
            >
              {TESTIMONIALS[activeTab].quote}
            </p>

            {/* Author */}
            <div className="flex items-center gap-[24px]">
              <Image
                src={TESTIMONIALS[activeTab].image}
                alt={TESTIMONIALS[activeTab].name}
                width={56}
                height={56}
                className="size-[56px] object-cover"
              />
              <div>
                <div
                  className="font-serif text-white"
                  style={{
                    fontSize: "24px",
                    lineHeight: "31.2px",
                  }}
                >
                  {TESTIMONIALS[activeTab].name}
                </div>
                <div
                  className="font-mono uppercase text-[#c1c0b7]"
                  style={{
                    fontSize: "16px",
                    lineHeight: "22.4px",
                    letterSpacing: "-0.544px",
                  }}
                >
                  {TESTIMONIALS[activeTab].role}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

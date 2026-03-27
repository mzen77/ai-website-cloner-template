"use client";

import { useState } from "react";
import Image from "next/image";

const TESTIMONIALS = [
  {
    id: "01",
    name: "Benjamin Harris",
    role: "Ui/Ux Design",
    image: "/images/author-image-6.webp",
    quote:
      "Working with this team has been an absolute game-changer. Their attention to design detail and user experience is second to none. Every interaction feels seamless and purposeful.",
  },
  {
    id: "02",
    name: "Michael Thompson",
    role: "Web development",
    image: "/images/author-image-4.webp",
    quote:
      "The development process was smooth and collaborative. They delivered a robust, scalable solution that perfectly aligned with our technical requirements and business goals.",
  },
  {
    id: "03",
    name: "David Anderson",
    role: "Project manger",
    image: "/images/author-image-5.webp",
    quote:
      "From planning to execution, the team demonstrated exceptional project management skills. They kept us informed at every stage and delivered ahead of schedule.",
  },
] as const;

export function AboutTestimonialSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-[#eae4dc] py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section label */}
        <div className="section-label mb-6">Testimonial</div>

        {/* Title */}
        <h2
          className="mb-6 max-w-[700px] font-sans font-normal text-black"
          style={{
            fontSize: "72px",
            lineHeight: "79.2px",
            letterSpacing: "-0.544px",
          }}
        >
          What Our Clients Are Saying
        </h2>

        {/* Description */}
        <p className="mb-14 max-w-[550px] font-mono text-[12px] uppercase leading-relaxed tracking-wider text-black/70">
          Our clients&apos; feedback drives us forward. Discover how businesses
          like yours have benefited from our customized solutions
        </p>

        {/* Tabs + content */}
        <div className="flex flex-col gap-10 lg:flex-row">
          {/* Tab buttons */}
          <div className="flex flex-col gap-4 lg:w-[320px]">
            {TESTIMONIALS.map((testimonial, index) => (
              <button
                key={testimonial.id}
                type="button"
                onClick={() => setActiveTab(index)}
                className={`flex items-center gap-4 rounded-[10px] p-5 text-left transition-colors ${
                  activeTab === index
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-black/5"
                }`}
              >
                <span
                  className={`font-mono text-[11px] uppercase tracking-wider ${
                    activeTab === index ? "text-white/50" : "text-black/40"
                  }`}
                >
                  {testimonial.id}
                </span>
                <div>
                  <p className="font-sans text-[18px] font-normal">
                    {testimonial.name}
                  </p>
                  <p
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      activeTab === index ? "text-white/60" : "text-black/50"
                    }`}
                  >
                    {testimonial.role}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Active testimonial content */}
          <div className="flex flex-1 flex-col gap-6 rounded-[10px] bg-white p-8 lg:flex-row lg:items-start lg:gap-10 lg:p-10">
            {/* Image */}
            <div className="shrink-0 overflow-hidden rounded-[10px]">
              <Image
                src={TESTIMONIALS[activeTab].image}
                alt={TESTIMONIALS[activeTab].name}
                width={280}
                height={320}
                className="h-[320px] w-[280px] object-cover"
              />
            </div>

            {/* Quote */}
            <div className="flex flex-1 flex-col justify-center">
              <div className="mb-6 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Image
                    key={i}
                    src="/images/star-icon.svg"
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mb-6 font-mono text-[13px] uppercase leading-relaxed tracking-wider text-black/80">
                &ldquo;{TESTIMONIALS[activeTab].quote}&rdquo;
              </p>
              <div>
                <p className="font-sans text-[20px] font-normal text-black">
                  {TESTIMONIALS[activeTab].name}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-black/50">
                  {TESTIMONIALS[activeTab].role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

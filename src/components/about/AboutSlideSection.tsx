"use client";

import { useState } from "react";
import Image from "next/image";

const SLIDE_IMAGES = [
  "/images/about-card-image-1.webp",
  "/images/about-card-image-2.webp",
  "/images/about-card-image-3.webp",
] as const;

const INFO_CARDS = [
  {
    title: "Our Mission",
    description:
      "To create websites that don't just look good but work smart combining bold visuals with performance, strategy",
  },
  {
    title: "Our Values",
    description:
      "To shape a digital world where design meets purpose where every pixel serves a goal, every interaction feels effortless",
  },
] as const;

export function AboutSlideSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToPrev = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? SLIDE_IMAGES.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentSlide((prev) =>
      prev === SLIDE_IMAGES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="bg-[#eae4dc] py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section label */}
        <div className="section-label mb-6">About us</div>

        {/* Title */}
        <h2
          className="mb-6 max-w-[700px] font-sans font-normal text-black"
          style={{ fontSize: "72px", lineHeight: "79.2px", letterSpacing: "-0.544px" }}
        >
          Building Customized Solutions Your Business
        </h2>

        {/* Description */}
        <p className="mb-12 max-w-[550px] font-mono text-[12px] uppercase leading-relaxed tracking-wider text-black/70">
          We specialize in building digital solutions that are uniquely crafted
          around your business goals. From modern UI/UX design to intelligent
          system development
        </p>

        {/* Image carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-[10px]">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {SLIDE_IMAGES.map((src, index) => (
                <div
                  key={src}
                  className="w-full shrink-0"
                >
                  <Image
                    src={src}
                    alt={`About slide ${index + 1}`}
                    width={1280}
                    height={600}
                    className="h-[500px] w-full rounded-[10px] object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <div className="mt-6 flex items-center gap-4">
            <button
              type="button"
              onClick={goToPrev}
              className="group flex size-12 items-center justify-center rounded-full border-2 border-black transition-colors hover:bg-black"
              aria-label="Previous slide"
            >
              <Image
                src="/images/slider-arrow-hover.svg"
                alt=""
                width={48}
                height={48}
                className="hidden size-12 group-hover:block"
                aria-hidden="true"
              />
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-black group-hover:hidden"
                aria-hidden="true"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={goToNext}
              className="group flex size-12 items-center justify-center rounded-full border-2 border-black transition-colors hover:bg-black"
              aria-label="Next slide"
            >
              <Image
                src="/images/slider-arrow-hover-2.svg"
                alt=""
                width={48}
                height={48}
                className="hidden size-12 group-hover:block"
                aria-hidden="true"
              />
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-black group-hover:hidden"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>

            {/* Slide indicator */}
            <span className="ml-2 font-mono text-[12px] uppercase tracking-wider text-black/60">
              {String(currentSlide + 1).padStart(2, "0")} /{" "}
              {String(SLIDE_IMAGES.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Info cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {INFO_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-[10px] bg-white p-8"
            >
              <h3 className="mb-4 font-sans text-[28px] font-normal text-black">
                {card.title}
              </h3>
              <p className="font-mono text-[12px] uppercase leading-relaxed tracking-wider text-black/70">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

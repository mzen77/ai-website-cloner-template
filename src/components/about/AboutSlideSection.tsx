"use client";

import { useState } from "react";
import Image from "next/image";

const SLIDES = [
  {
    title: "Our Mission",
    description:
      "To create websites that don\u2019t just look good but work smart combining bold visuals with performance, strategy",
    image: "/images/about-card-image-1.webp",
  },
  {
    title: "Our Values",
    description:
      "To shape a digital world where design meets purpose where every pixel serves a goal, every interaction feels effortles",
    image: "/images/about-card-image-2.webp",
  },
  {
    title: "Our Mission",
    description:
      "To create websites that don\u2019t just look good but work smart combining bold visuals with performance, strategy",
    image: "/images/about-card-image-3.webp",
  },
] as const;

export function AboutSlideSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToPrev = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? SLIDES.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentSlide((prev) =>
      prev === SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="overflow-clip py-[112px]">
      <div className="mx-auto max-w-[1310px] px-[15px]">
        {/* Title box - centered */}
        <div className="mx-auto mb-[64px] flex max-w-[824px] flex-col items-center gap-[16px]">
          {/* Section label */}
          <div className="flex items-center gap-[12px]">
            <div className="size-[6px] rounded-full bg-black" />
            <div
              className="font-mono text-black"
              style={{ fontSize: "20px", lineHeight: "26px" }}
            >
              About us
            </div>
          </div>

          {/* Title */}
          <div className="mb-[8px] max-w-[588px]">
            <h2
              className="text-center font-serif font-normal text-black"
              style={{
                fontSize: "56px",
                lineHeight: "61.6px",
                letterSpacing: "-0.544px",
              }}
            >
              Building Customized Solutions Your Business
            </h2>
          </div>

          {/* Description */}
          <p
            className="text-center font-mono uppercase text-[#595959]"
            style={{
              fontSize: "16px",
              lineHeight: "22.4px",
              letterSpacing: "-0.544px",
            }}
          >
            We specialize in building digital solutions that are uniquely crafted
            around your business goals. From modern UI/UX design to intelligent
            system development
          </p>
        </div>

        {/* Slider */}
        <div className="relative mb-[64px]">
          <div className="overflow-visible">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentSlide * (634 + 32)}px)`,
              }}
            >
              {SLIDES.map((slide, index) => (
                <div
                  key={index}
                  className="mr-[32px] w-[634px] shrink-0"
                >
                  <div className="flex h-[394px] overflow-visible rounded-[10px] bg-white">
                    {/* Text side */}
                    <div className="flex w-[354px] flex-col justify-between p-[32px]">
                      <h2
                        className="font-serif font-normal text-black"
                        style={{
                          fontSize: "40px",
                          lineHeight: "52px",
                          letterSpacing: "-1px",
                        }}
                      >
                        {slide.title}
                      </h2>
                      <p
                        className="font-mono uppercase text-[#595959]"
                        style={{
                          fontSize: "16px",
                          lineHeight: "22.4px",
                          letterSpacing: "-0.544px",
                        }}
                      >
                        {slide.description}
                      </p>
                    </div>
                    {/* Image side */}
                    <div className="w-[280px] overflow-hidden rounded-r-[10px]">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        width={280}
                        height={394}
                        className="h-[394px] w-[280px] object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="absolute bottom-[10px] left-0 flex items-center gap-[12px]">
            {/* Left arrow */}
            <button
              type="button"
              onClick={goToPrev}
              className="flex size-[38px] items-center justify-center rounded-full bg-white transition-colors hover:bg-black/10"
              aria-label="Previous slide"
            >
              <Image
                src="/images/slider-arrow-2.svg"
                alt=""
                width={15}
                height={12}
                aria-hidden="true"
              />
            </button>

            {/* Right arrow */}
            <button
              type="button"
              onClick={goToNext}
              className="flex size-[38px] items-center justify-center rounded-[24px] bg-[#c9685f] transition-colors hover:bg-[#b55a52]"
              aria-label="Next slide"
            >
              <Image
                src="/images/slider-arrow-hover.svg"
                alt=""
                width={15}
                height={12}
                aria-hidden="true"
              />
            </button>

            {/* Slide indicators */}
            <div className="flex items-center gap-[8px]">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentSlide(i)}
                  className={`rounded-full px-[8px] py-[3.2px] font-serif text-[16px] text-black ${
                    currentSlide === i
                      ? "bg-white"
                      : "bg-white/40"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

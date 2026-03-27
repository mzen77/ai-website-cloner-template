"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const tabs = [
  {
    title: "What services does Widora offer?",
    image: "/images/values-image-1.webp",
  },
  {
    title: "Modern & Innovation-Driven",
    image: "/images/values-image-2.webp",
  },
  {
    title: "Growth & Scalability Focus",
    image: "/images/values-image-3.webp",
  },
  {
    title: "Trust & Reliability",
    image: "/images/values-image-4.webp",
  },
];

const description =
  "Helping Teams Build, Manage, and Scale High-Performance Cloud Environments with Total Confidence";

export function ValuesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (titleRef.current) {
      observer.observe(titleRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Top Row: Title + Description + Button */}
        <div className="mb-16 flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
          {/* Left side */}
          <div className="max-w-[717px]">
            {/* Section label */}
            <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[1px]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-black" />
              Core Values
            </div>

            {/* Title */}
            <h2
              ref={titleRef}
              className={cn(
                "font-sans text-[72px] font-normal leading-[79.2px] tracking-[-0.544px] text-black transition-all duration-700",
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              )}
            >
              Empowering Businesses with Intelligent Secure
            </h2>
          </div>

          {/* Right side */}
          <div className="flex shrink-0 flex-col items-start gap-6 lg:items-end">
            {/* Description */}
            <p className="max-w-[340px] font-mono text-xs uppercase leading-relaxed tracking-[1px] text-black lg:text-right">
              Cloudify&apos;s values empower us to build future-ready cloud
              solutions. By embracing innovation, collaboration
            </p>

            {/* View programs button */}
            <a
              href="#"
              className="group inline-flex items-center gap-3 rounded-[80px] border-2 border-black bg-transparent px-5 py-3 transition-colors hover:bg-black hover:text-white"
            >
              <span className="font-mono text-xs uppercase tracking-[1px]">
                View programs
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500">
                <Image
                  src="/images/button-arrow.svg"
                  alt=""
                  width={14}
                  height={14}
                />
              </span>
            </a>
          </div>
        </div>

        {/* Main Content: Two columns */}
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left column: Accordion tabs */}
          <div className="flex w-full flex-col gap-6 lg:w-[608px]">
            {tabs.map((tab, index) => {
              const isActive = activeTab === index;

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveTab(index)}
                  className={cn(
                    "w-full cursor-pointer text-left transition-all duration-500 ease-in-out",
                    isActive
                      ? "rounded-[10px] bg-black p-6 text-white"
                      : "border-b border-[#d4cec6] bg-transparent px-6 py-6"
                  )}
                >
                  {/* Tab header */}
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      className={cn(
                        "font-sans font-normal transition-all duration-300",
                        isActive ? "text-[28px] leading-tight" : "text-xl"
                      )}
                    >
                      {tab.title}
                    </h3>

                    {/* Arrow icon */}
                    <span
                      className={cn(
                        "mt-1 flex shrink-0 items-center justify-center rounded-full transition-all duration-300",
                        isActive
                          ? "h-10 w-10 bg-red-500"
                          : "h-8 w-8 bg-transparent"
                      )}
                    >
                      <Image
                        src="/images/value-arrow.svg"
                        alt=""
                        width={16}
                        height={16}
                        className={cn(
                          "transition-all duration-300",
                          isActive ? "brightness-0 invert" : ""
                        )}
                      />
                    </span>
                  </div>

                  {/* Expandable description */}
                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-500 ease-in-out",
                      isActive
                        ? "mt-4 max-h-40 opacity-100"
                        : "max-h-0 opacity-0"
                    )}
                  >
                    <p className="font-mono text-xs uppercase leading-relaxed tracking-[1px] text-white/80">
                      {description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right column: Image */}
          <div className="relative flex-1 overflow-hidden rounded-[10px] lg:min-h-[500px]">
            {tabs.map((tab, index) => (
              <div
                key={index}
                className={cn(
                  "absolute inset-0 transition-opacity duration-500",
                  activeTab === index
                    ? "z-10 opacity-100"
                    : "z-0 opacity-0"
                )}
              >
                <Image
                  src={tab.image}
                  alt={tab.title}
                  fill
                  className="rounded-[10px] object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

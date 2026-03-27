"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const TABS = [
  {
    heading: "What services does Widora offer?",
    description:
      "Helping Teams Build, Manage, and Scale High-Performance Cloud Environments with Total Confidence",
    image: "/images/values-image-1.webp",
  },
  {
    heading: "Modern & Innovation-Driven",
    description:
      "Helping Teams Build, Manage, and Scale High-Performance Cloud Environments with Total Confidence",
    image: "/images/values-image-2.webp",
  },
  {
    heading: "Growth & Scalability Focus",
    description:
      "Helping Teams Build, Manage, and Scale High-Performance Cloud Environments with Total Confidence",
    image: "/images/values-image-3.webp",
  },
  {
    heading: "Trust & Reliability",
    description:
      "Helping Teams Build, Manage, and Scale High-Performance Cloud Environments with Total Confidence",
    image: "/images/values-image-4.webp",
  },
] as const

export function ValuesSection() {
  const [activeTab, setActiveTab] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const imageGridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        })
      }

      if (imageGridRef.current) {
        gsap.from(imageGridRef.current, {
          scale: 0.95,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: imageGridRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleTabClick = useCallback((index: number) => {
    setActiveTab(index)
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{ paddingTop: 120, paddingBottom: 120 }}
      className="bg-white"
    >
      <div className="mx-auto" style={{ maxWidth: 1280, paddingLeft: 24, paddingRight: 24 }}>
        {/* Top area */}
        <div ref={titleRef} className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-16 mb-16 lg:mb-20">
          <div className="flex-1">
            {/* Section label */}
            <div className="flex items-center gap-2 mb-6">
              <span
                className="inline-block rounded-full"
                style={{
                  width: 8,
                  height: 8,
                  backgroundColor: "#c9685f",
                }}
              />
              <span
                className="font-mono uppercase tracking-wider"
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 14,
                  color: "#1c1c1c",
                }}
              >
                Core Values
              </span>
            </div>

            {/* Large heading */}
            <h2
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 72,
                fontWeight: 400,
                lineHeight: "79.2px",
                letterSpacing: "-0.544px",
                color: "#1c1c1c",
              }}
              className="max-w-2xl text-[40px] leading-[44px] md:text-[56px] md:leading-[62px] lg:text-[72px] lg:leading-[79.2px]"
            >
              Empowering Businesses with Intelligent Secure
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 lg:max-w-sm lg:pt-12">
            <p
              style={{
                fontSize: 16,
                lineHeight: "24px",
                color: "#555",
              }}
            >
              Cloudify&apos;s values empower us to build future-ready cloud
              solutions. By embracing innovation, collaboration
            </p>

            {/* View programs button */}
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-3 rounded-full transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "#000",
                color: "#fff",
                padding: "12px 12px 12px 24px",
                fontSize: 15,
                fontWeight: 500,
              }}
            >
              <span>View programs</span>
              <span
                className="inline-flex items-center justify-center rounded-full"
                style={{
                  width: 36,
                  height: 36,
                  backgroundColor: "#c9685f",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 7h12M8 2l5 5-5 5"
                    stroke="#fff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>

        {/* Tab/Accordion area */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Left side: Image grid */}
          <div
            ref={imageGridRef}
            className="w-full lg:w-1/2"
          >
            <div className="grid grid-cols-2 gap-4">
              {TABS.map((tab, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-xl transition-all duration-300 ease-in-out"
                  style={{
                    aspectRatio: "1 / 1",
                    opacity: activeTab === index ? 1 : 0.5,
                    transform: activeTab === index ? "scale(1)" : "scale(0.97)",
                  }}
                >
                  <Image
                    src={tab.image}
                    alt={tab.heading}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right side: Accordion tabs */}
          <div className="w-full lg:w-1/2">
            {TABS.map((tab, index) => {
              const isActive = activeTab === index

              return (
                <div
                  key={index}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleTabClick(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      handleTabClick(index)
                    }
                  }}
                  className="cursor-pointer transition-all duration-300 ease-in-out"
                  style={{
                    backgroundColor: isActive ? "#000" : "transparent",
                    color: isActive ? "#fff" : "#1c1c1c",
                    borderRadius: isActive ? 10 : 0,
                    padding: isActive ? 24 : "24px 24px 24px 0",
                    borderBottom: isActive ? "none" : "1px solid #e5e5e5",
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      style={{
                        fontFamily: "'Instrument Serif', serif",
                        fontSize: 40,
                        lineHeight: "44px",
                        letterSpacing: "-0.544px",
                        fontWeight: 400,
                      }}
                      className="text-[28px] leading-[32px] md:text-[36px] md:leading-[40px] lg:text-[40px] lg:leading-[44px]"
                    >
                      {tab.heading}
                    </h3>
                    <Image
                      src="/images/value-arrow.svg"
                      alt=""
                      width={13}
                      height={15}
                      className="mt-2 shrink-0 transition-transform duration-300"
                      style={{
                        filter: isActive ? "invert(1)" : "none",
                        transform: isActive ? "rotate(90deg)" : "rotate(0deg)",
                      }}
                    />
                  </div>

                  <div
                    className="overflow-hidden transition-all duration-300 ease-in-out"
                    style={{
                      maxHeight: isActive ? 200 : 0,
                      opacity: isActive ? 1 : 0,
                      marginTop: isActive ? 16 : 0,
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "'Instrument Serif', serif",
                        fontSize: 18,
                        lineHeight: "26px",
                        color: isActive
                          ? "rgba(255, 255, 255, 0.7)"
                          : "#888",
                      }}
                    >
                      {tab.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Plan {
  name: string;
  monthlyPrice: string;
  yearlyPrice: string;
  isActive: boolean;
  features: string[];
}

const plans: Plan[] = [
  {
    name: "Free",
    monthlyPrice: "$0000",
    yearlyPrice: "$0000",
    isActive: false,
    features: [
      "Offer multiple pricing tiers",
      "Differentiation Clearly outline",
      "Clear Differentiation: Clearly",
      "communicate pricing structure",
      "free tier with essential features.",
    ],
  },
  {
    name: "Popular",
    monthlyPrice: "$1500",
    yearlyPrice: "$1260",
    isActive: true,
    features: [
      "Show different subscription options.",
      "Point out the special traits.",
      "Stress the main differences.",
      "explain the pricing structure.",
      "free tier with essential features.",
    ],
  },
  {
    name: "Pro",
    monthlyPrice: "$3200",
    yearlyPrice: "$2560",
    isActive: false,
    features: [
      "Offer multiple pricing tiers",
      "Differentiation Clearly outline",
      "Clear Differentiation: Clearly",
      "communicate pricing structure",
      "a free tier with limited features",
    ],
  },
];

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/price-bg.jpg"
          alt=""
          fill
          className="object-cover object-center"
          priority={false}
        />
      </div>

      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header */}
        <div className="text-center mb-12">
          {/* Section label */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="block w-1.5 h-1.5 rounded-full bg-black" />
            <span className="font-mono text-xs uppercase tracking-[1px] text-black">
              Pricing Plan
            </span>
          </div>

          {/* Title */}
          <h2
            className="font-sans text-[72px] font-normal leading-[79.2px] tracking-[-0.544px] text-black mb-4"
          >
            Flexible pricing for every need
          </h2>

          {/* Subtitle */}
          <p className="font-mono text-xs uppercase tracking-[1px] text-[#888] max-w-2xl mx-auto">
            Choose a plan that fits your needs, from basic assistance to advanced
            AI-powered automation.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="relative flex items-center rounded-full border border-black/10 bg-white/80 backdrop-blur-sm p-1">
            {/* Sliding indicator */}
            <div
              className={cn(
                "absolute top-1 bottom-1 rounded-full bg-black transition-all duration-300 ease-in-out",
                isYearly ? "left-[calc(50%)] right-1" : "left-1 right-[calc(50%)]"
              )}
            />
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              className={cn(
                "relative z-10 px-6 py-2 rounded-full font-mono text-xs uppercase tracking-[1px] transition-colors duration-300",
                !isYearly ? "text-white" : "text-black"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              className={cn(
                "relative z-10 px-6 py-2 rounded-full font-mono text-xs uppercase tracking-[1px] transition-colors duration-300",
                isYearly ? "text-white" : "text-black"
              )}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "rounded-[10px] p-8",
                plan.isActive ? "bg-black text-white" : "bg-white text-black"
              )}
            >
              {/* Plan name */}
              <p
                className={cn(
                  "font-mono text-xs uppercase tracking-[1px] mb-4",
                  plan.isActive ? "text-white" : "text-black"
                )}
              >
                {plan.name}
              </p>

              {/* Price */}
              <p
                className={cn(
                  "font-sans text-[56px] font-normal leading-tight mb-2",
                  plan.isActive ? "text-white" : "text-black"
                )}
              >
                {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
              </p>

              {/* Subtitle */}
              <p
                className={cn(
                  "font-mono text-xs mb-6",
                  plan.isActive ? "text-white/70" : "text-black/60"
                )}
              >
                Get started for free MarketAI
              </p>

              {/* Button */}
              <button
                type="button"
                className={cn(
                  "w-full rounded-full border py-3 px-6 font-mono text-xs uppercase tracking-[1px] transition-colors mb-6",
                  plan.isActive
                    ? "border-white bg-white text-black hover:bg-white/90"
                    : "border-black bg-transparent text-black hover:bg-black hover:text-white"
                )}
              >
                View all Project
              </button>

              {/* Divider */}
              <div
                className={cn(
                  "h-px mb-6",
                  plan.isActive ? "bg-white/20" : "bg-black/10"
                )}
              />

              {/* Features label */}
              <p
                className={cn(
                  "font-mono text-xs uppercase tracking-[1px] mb-4",
                  plan.isActive ? "text-white/70" : "text-black/60"
                )}
              >
                Main features
              </p>

              {/* Feature list */}
              <ul className="space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Image
                      src={
                        plan.isActive
                          ? "/images/white-plan-feature-check.svg"
                          : "/images/plan-feature-check.svg"
                      }
                      alt=""
                      width={16}
                      height={16}
                      className="mt-0.5 shrink-0"
                    />
                    <span
                      className={cn(
                        "font-mono text-xs",
                        plan.isActive ? "text-white/80" : "text-black/70"
                      )}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

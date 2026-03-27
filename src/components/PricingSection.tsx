"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type BillingCycle = "monthly" | "yearly";

interface PricingPlan {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  buttonLabel: string;
  features: string[];
  variant: "light" | "dark";
}

const plans: PricingPlan[] = [
  {
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    buttonLabel: "Get started for free MarketAI",
    features: [
      "Offer multiple pricing tiers",
      "Differentiation Clearly outline",
      "Clear Differentiation: Clearly communicate",
      "pricing structure,",
      "free tier with essential features.",
    ],
    variant: "light",
  },
  {
    name: "Popular",
    monthlyPrice: 1500,
    yearlyPrice: 1260,
    buttonLabel: "Get started for free MarketAI",
    features: [
      "Show different subscription options.",
      "Point out the special traits.",
      "Stress the main differences.",
      "explain the pricing structure.",
      "free tier with essential features.",
    ],
    variant: "dark",
  },
  {
    name: "Pro",
    monthlyPrice: 3200,
    yearlyPrice: 2560,
    buttonLabel: "Get started for free MarketAI",
    features: [
      "Offer multiple pricing tiers",
      "Differentiation Clearly outline",
      "Clear Differentiation: Clearly communicate",
      "pricing structure,",
      "free tier with essential features.",
    ],
    variant: "light",
  },
];

function formatPrice(price: number): { dollars: string; cents: string } {
  const str = price.toString();
  if (price === 0) {
    return { dollars: "0", cents: "" };
  }
  return { dollars: `${str}`, cents: "000" };
}

function PricingCard({
  plan,
  billingCycle,
}: {
  plan: PricingPlan;
  billingCycle: BillingCycle;
}) {
  const price =
    billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
  const { dollars, cents } = formatPrice(price);
  const isDark = plan.variant === "dark";
  const checkIcon = isDark
    ? "/images/plan-feature-check-white.svg"
    : "/images/plan-feature-check.svg";

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl p-10",
        isDark ? "bg-black text-white" : "bg-white text-[#1a1a1a]"
      )}
    >
      {/* Plan name */}
      <span className="font-mono text-sm uppercase tracking-wider">
        {plan.name}
      </span>

      {/* Price */}
      <div className="mt-6 flex items-baseline">
        <span className="font-serif text-[56px] leading-[1.1] tracking-[-0.544px]">
          ${dollars}
        </span>
        {cents && (
          <span className="font-serif text-[20px] leading-[1.1] align-super">
            {cents}
          </span>
        )}
      </div>

      {/* Button */}
      <button
        className={cn(
          "mt-8 w-full rounded-full py-3.5 text-sm font-medium transition-colors",
          isDark
            ? "border border-white/20 bg-transparent text-white hover:bg-white/10"
            : "border border-black/10 bg-transparent text-[#1a1a1a] hover:bg-black/5"
        )}
      >
        {plan.buttonLabel}
      </button>

      {/* Features */}
      <div className="mt-8">
        <span className="font-mono text-xs uppercase tracking-wider opacity-60">
          Main features
        </span>
        <ul className="mt-4 flex flex-col gap-3">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Image
                src={checkIcon}
                alt=""
                width={20}
                height={20}
                className="mt-0.5 shrink-0"
              />
              <span className="font-mono text-sm leading-relaxed">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards) return;

    const cardElements = cards.querySelectorAll("[data-pricing-card]");

    gsap.set(cardElements, { opacity: 0, y: 60 });

    const ctx = gsap.context(() => {
      gsap.to(cardElements, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cards,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-cover bg-center py-28"
      style={{
        backgroundImage: "url('/images/price-bg.jpg')",
        paddingTop: "112px",
        paddingBottom: "112px",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Top area */}
        <div className="mb-14 max-w-2xl">
          {/* Section label */}
          <div className="mb-4 flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-[#c9685f]" />
            <span className="font-mono text-sm uppercase tracking-wider text-[#1a1a1a]">
              Pricing Plan
            </span>
          </div>

          {/* Title */}
          <h2 className="font-serif text-[56px] leading-[61.6px] tracking-[-0.544px] text-[#1a1a1a]">
            Flexible pricing for every need
          </h2>

          {/* Description */}
          <p className="mt-5 text-base leading-relaxed text-[#1a1a1a]/60">
            Choose a plan that fits your needs, from basic assistance to
            advanced AI-powered automation.
          </p>
        </div>

        {/* Monthly/Yearly Toggle */}
        <div className="mb-12 flex">
          <div className="inline-flex rounded-full bg-black/5 p-1">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all",
                billingCycle === "monthly"
                  ? "bg-black text-white"
                  : "bg-transparent text-black"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all",
                billingCycle === "yearly"
                  ? "bg-black text-white"
                  : "bg-transparent text-black"
              )}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {plans.map((plan) => (
            <div key={plan.name} data-pricing-card>
              <PricingCard plan={plan} billingCycle={billingCycle} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

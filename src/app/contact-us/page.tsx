"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BUDGET_OPTIONS = [
  "Select budget range",
  "$1,000 - $5,000",
  "$5,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000 - $50,000",
  "$50,000+",
] as const;

export default function ContactUsPage() {
  const heroRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero content fade-up
      const heroEl = heroRef.current;
      if (heroEl) {
        const fadeEls =
          heroEl.querySelectorAll<HTMLElement>("[data-fade-up]");
        gsap.set(fadeEls, { opacity: 0, y: 40 });
        gsap.to(fadeEls, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.15,
          delay: 0.2,
        });
      }

      // Form elements fade-up on scroll
      const formEl = formRef.current;
      if (formEl) {
        const formFields =
          formEl.querySelectorAll<HTMLElement>("[data-fade-up]");
        gsap.set(formFields, { opacity: 0, y: 40 });
        gsap.to(formFields, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: formEl,
            start: "top 80%",
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="bg-page">
      <Navbar />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="pb-20 pt-[160px] max-md:pb-12 max-md:pt-[120px]"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            {/* Left Column */}
            <div className="flex flex-col gap-8">
              {/* Section label */}
              <div className="flex items-center gap-2" data-fade-up>
                <span className="inline-block size-2 rounded-full bg-accent" />
                <span className="font-mono text-sm uppercase tracking-wide">
                  MEET Cloudify
                </span>
              </div>

              {/* Heading */}
              <h1
                data-fade-up
                className="font-serif text-[56px] font-normal leading-[64px] tracking-[-0.544px] text-black max-lg:text-[40px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px]"
              >
                Unlock the future of voice support
              </h1>

              {/* Description */}
              <p
                data-fade-up
                className="max-w-[520px] font-mono text-base uppercase leading-[1.5] tracking-[-0.544px] text-foreground-muted"
              >
                Our AI Voice Agent handles customer inquiries with natural
                conversation, 24/7 availability, and seamless integration into
                your existing support infrastructure.
              </p>

              {/* Learn More button */}
              <div data-fade-up>
                <Link
                  href="/about"
                  className="primary-button dark"
                >
                  <span>LEARN MORE</span>
                  <span className="icon-box">
                    <Image
                      src="/images/button-arrow.svg"
                      alt=""
                      width={20}
                      height={20}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Column - Contact Info */}
            <div className="flex flex-col justify-end gap-8">
              <div data-fade-up className="flex flex-col gap-4">
                <p className="font-mono text-xs uppercase tracking-widest text-foreground-muted">
                  Phone
                </p>
                <a
                  href="tel:+18884568970"
                  className="font-serif text-2xl text-black transition-opacity hover:opacity-70"
                >
                  +1 (888) 456 8970
                </a>
              </div>
              <div data-fade-up className="flex flex-col gap-4">
                <p className="font-mono text-xs uppercase tracking-widest text-foreground-muted">
                  Email
                </p>
                <a
                  href="mailto:support@webflow.com"
                  className="font-serif text-2xl text-black transition-opacity hover:opacity-70"
                >
                  support@webflow.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="pb-[120px] max-md:pb-16">
        <div className="mx-auto max-w-[1280px] px-6">
          <div
            ref={formRef}
            className="mx-auto max-w-[800px] rounded-[20px] bg-white p-10 max-md:p-6"
          >
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-16 text-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-accent/10">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c9685f"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h2 className="font-serif text-3xl text-black">
                  Thank you!
                </h2>
                <p className="font-mono text-sm uppercase text-foreground-muted">
                  Your submission has been received!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <h2
                  data-fade-up
                  className="mb-2 font-serif text-[40px] leading-[48px] tracking-[-0.544px] text-black max-md:text-[28px] max-md:leading-[36px]"
                >
                  Get in touch
                </h2>

                {/* Name row */}
                <div
                  data-fade-up
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2"
                >
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="firstName"
                      className="font-mono text-xs uppercase tracking-widest text-foreground-muted"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="John"
                      className="rounded-[10px] border border-border-light bg-transparent px-4 py-3 font-mono text-sm text-black outline-none transition-colors focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="lastName"
                      className="font-mono text-xs uppercase tracking-widest text-foreground-muted"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      placeholder="Doe"
                      className="rounded-[10px] border border-border-light bg-transparent px-4 py-3 font-mono text-sm text-black outline-none transition-colors focus:border-accent"
                    />
                  </div>
                </div>

                {/* Email + Phone row */}
                <div
                  data-fade-up
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2"
                >
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="font-mono text-xs uppercase tracking-widest text-foreground-muted"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="john@example.com"
                      className="rounded-[10px] border border-border-light bg-transparent px-4 py-3 font-mono text-sm text-black outline-none transition-colors focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="phone"
                      className="font-mono text-xs uppercase tracking-widest text-foreground-muted"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      className="rounded-[10px] border border-border-light bg-transparent px-4 py-3 font-mono text-sm text-black outline-none transition-colors focus:border-accent"
                    />
                  </div>
                </div>

                {/* Budget */}
                <div data-fade-up className="flex flex-col gap-2">
                  <label
                    htmlFor="budget"
                    className="font-mono text-xs uppercase tracking-widest text-foreground-muted"
                  >
                    Budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    defaultValue=""
                    className="appearance-none rounded-[10px] border border-border-light bg-transparent px-4 py-3 font-mono text-sm text-black outline-none transition-colors focus:border-accent"
                  >
                    <option value="" disabled>
                      Select budget range
                    </option>
                    {BUDGET_OPTIONS.filter((_, i) => i > 0).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div data-fade-up className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="font-mono text-xs uppercase tracking-widest text-foreground-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your project..."
                    className="resize-none rounded-[10px] border border-border-light bg-transparent px-4 py-3 font-mono text-sm text-black outline-none transition-colors focus:border-accent"
                  />
                </div>

                {/* Submit */}
                <div data-fade-up>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-black px-8 py-4 font-serif text-base text-white transition-opacity hover:opacity-90"
                  >
                    Send Message
                    <span className="flex size-9 items-center justify-center rounded-full bg-accent">
                      <Image
                        src="/images/button-arrow.svg"
                        alt=""
                        width={20}
                        height={20}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { FooterSection } from "@/components/FooterSection";

export default function ContactUsPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <Navbar />

      {/* Contact Section */}
      <section className="pt-[200px] pb-[112px] max-md:pt-[140px] max-md:pb-[64px]">
        <div className="mx-auto max-w-[1310px] px-[15px]">
          <div className="flex justify-between gap-[24px] max-lg:flex-col max-lg:gap-[48px]">
            {/* Left Column */}
            <div
              className="flex flex-col gap-[16px]"
              style={{ maxWidth: 608 }}
            >
              {/* Section label */}
              <div className="section-label">
                MEET Cloudify
              </div>

              {/* Heading */}
              <h1
                className="font-serif text-[72px] leading-[79.2px] text-black max-lg:text-[48px] max-lg:leading-[52.8px] max-md:text-[36px] max-md:leading-[40px]"
                style={{ letterSpacing: "-0.544px" }}
              >
                Unlock the future of voice support
              </h1>

              {/* Description */}
              <p
                className="font-mono text-[16px] uppercase leading-[1.5] text-foreground-muted"
                style={{ letterSpacing: "-0.544px" }}
              >
                Our AI Voice Agent isn&apos;t just automated &mdash; it&apos;s intelligent,
                adaptive, and designed to deliver seamless, human-like interactions
                that scale.
              </p>

              {/* Learn More button */}
              <div className="mt-[8px]">
                <Link href="/about" className="primary-button dark">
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

              {/* Contact Info */}
              <div className="mt-[24px] flex flex-col gap-[24px]">
                <div className="flex flex-col gap-[8px]">
                  <span
                    className="font-serif text-[16px] capitalize text-black"
                    style={{ letterSpacing: "-0.544px" }}
                  >
                    Contact Me
                  </span>
                  <a
                    href="tel:+18884568970"
                    className="font-mono text-[20px] text-black transition-opacity hover:opacity-70"
                  >
                    +1 (888) 456 8970
                  </a>
                </div>
                <div className="flex flex-col gap-[8px]">
                  <span
                    className="font-serif text-[16px] capitalize text-black"
                    style={{ letterSpacing: "-0.544px" }}
                  >
                    Email address
                  </span>
                  <a
                    href="mailto:support@webflow.com"
                    className="font-mono text-[20px] text-black transition-opacity hover:opacity-70"
                  >
                    support@webflow.com
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div
              className="flex flex-col gap-[24px]"
              style={{ maxWidth: 608, width: "100%" }}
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
                <form onSubmit={handleSubmit} className="flex flex-col gap-[24px]">
                  {/* First Name + Last Name */}
                  <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2">
                    <div className="flex flex-col gap-[8px]">
                      <label
                        htmlFor="firstName"
                        className="font-serif text-[20px] text-black"
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="First-Name"
                        placeholder="Enter name"
                        className="h-[50px] rounded-[10px] border border-transparent px-4 font-mono text-[14px] text-black outline-none transition-colors focus:border-accent"
                        style={{ backgroundColor: "#f3f5ea" }}
                      />
                    </div>
                    <div className="flex flex-col gap-[8px]">
                      <label
                        htmlFor="lastName"
                        className="font-serif text-[20px] text-black"
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="Last-Name"
                        placeholder="Last Name"
                        className="h-[50px] rounded-[10px] border border-transparent px-4 font-mono text-[14px] text-black outline-none transition-colors focus:border-accent"
                        style={{ backgroundColor: "#f3f5ea" }}
                      />
                    </div>
                  </div>

                  {/* Email + Phone */}
                  <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2">
                    <div className="flex flex-col gap-[8px]">
                      <label
                        htmlFor="email"
                        className="font-serif text-[20px] text-black"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="Email"
                        placeholder="support@webflow.com"
                        className="h-[50px] rounded-[10px] border border-transparent px-4 font-mono text-[14px] text-black outline-none transition-colors focus:border-accent"
                        style={{ backgroundColor: "#f3f5ea" }}
                      />
                    </div>
                    <div className="flex flex-col gap-[8px]">
                      <label
                        htmlFor="phone"
                        className="font-serif text-[20px] text-black"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="Phone"
                        placeholder="+ 123 321 123 1231"
                        className="h-[50px] rounded-[10px] border border-transparent px-4 font-mono text-[14px] text-black outline-none transition-colors focus:border-accent"
                        style={{ backgroundColor: "#f3f5ea" }}
                      />
                    </div>
                  </div>

                  {/* Budget */}
                  <div className="flex flex-col gap-[8px]">
                    <label
                      htmlFor="budget"
                      className="font-serif text-[20px] text-black"
                    >
                      Budget
                    </label>
                    <input
                      type="number"
                      id="budget"
                      name="Number"
                      placeholder="What's your budget"
                      className="h-[50px] rounded-[10px] border border-transparent px-4 font-mono text-[14px] text-black outline-none transition-colors focus:border-accent"
                      style={{ backgroundColor: "#f3f5ea" }}
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-[8px]">
                    <label
                      htmlFor="message"
                      className="font-serif text-[20px] text-black"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="Message"
                      rows={7}
                      placeholder="Tell us about your project.."
                      className="resize-none rounded-[10px] border border-transparent px-4 py-3 font-mono text-[14px] text-black outline-none transition-colors focus:border-accent"
                      style={{ backgroundColor: "#f3f5ea", height: 204 }}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="h-[48px] w-full cursor-pointer rounded-[80px] bg-black font-mono text-[16px] uppercase text-white transition-opacity hover:opacity-90"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}

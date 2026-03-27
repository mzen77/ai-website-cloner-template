"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavLinkItem {
  label: string;
  href: string;
}

const navLinks: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing-plan" },
];

const dropdownPages: { heading: string; links: NavLinkItem[] }[] = [
  {
    heading: "Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Project", href: "/project" },
      { label: "Pricing", href: "/pricing-plan" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Single Pages",
    links: [
      { label: "Service Single", href: "/service-single" },
      { label: "Project Single", href: "/project-single" },
      { label: "Blog Single", href: "/blog-single" },
      { label: "Pricing Single", href: "/pricing-single" },
      { label: "Sign in", href: "/sign-in" },
      { label: "Sign Up", href: "/sign-up" },
    ],
  },
  {
    heading: "Utility Pages",
    links: [
      { label: "Style Guide", href: "/style-guide" },
      { label: "Licenses", href: "/licenses" },
      { label: "Changelog", href: "/changelog" },
      { label: "Password", href: "/password" },
      { label: "404", href: "/404" },
    ],
  },
];

const navLinkClasses =
  "font-mono text-[12px] uppercase tracking-[1px] text-white transition-colors hover:text-white/80";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="absolute left-0 top-0 z-[1000] mt-6 w-full"
      style={{ transition: "background-color 0.3s" }}
    >
      <div className="mx-auto flex h-[90px] max-w-[1280px] items-center justify-between px-[15px] py-4">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/nav-logo.svg"
            alt="Cloudify Logo"
            width={137}
            height={34}
            priority
          />
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={navLinkClasses}>
                {link.label}
              </Link>
            </li>
          ))}

          {/* All Pages Dropdown */}
          <li className="group relative">
            <button
              type="button"
              className={cn(
                navLinkClasses,
                "flex items-center gap-1.5 cursor-pointer"
              )}
            >
              All Pages
              <Image
                src="/images/chevron-down-nav.svg"
                alt=""
                width={14}
                height={14}
                className="transition-transform group-hover:rotate-180"
              />
            </button>

            {/* Dropdown Panel */}
            <div
              className={cn(
                "pointer-events-none absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition-all duration-200",
                "group-hover:pointer-events-auto group-hover:opacity-100"
              )}
            >
              <div className="grid min-w-[520px] grid-cols-3 gap-6 rounded-xl bg-white p-6 shadow-xl">
                {dropdownPages.map((section) => (
                  <div key={section.heading}>
                    <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[1px] text-neutral-400">
                      {section.heading}
                    </p>
                    <ul className="flex flex-col gap-2">
                      {section.links.map((link) => (
                        <li key={`${section.heading}-${link.label}`}>
                          <Link
                            href={link.href}
                            className="block font-mono text-[13px] text-neutral-700 transition-colors hover:text-black"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>
        </ul>

        {/* Get Started Button (Desktop) */}
        <Link
          href="/contact"
          className="group/btn hidden shrink-0 items-center gap-0 rounded-[80px] border-2 border-white bg-white py-2 pl-6 pr-2 lg:flex"
        >
          <span className="relative h-[14px] overflow-hidden">
            <span
              className={cn(
                "flex flex-col transition-transform duration-300",
                "group-hover/btn:-translate-y-1/2"
              )}
            >
              <span className="font-mono text-[12px] uppercase leading-[14px] tracking-[1px] text-black">
                Get Started
              </span>
              <span className="font-mono text-[12px] uppercase leading-[14px] tracking-[1px] text-black">
                Get Started
              </span>
            </span>
          </span>
          <span className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#c0392b]">
            <Image
              src="/images/button-arrow.svg"
              alt=""
              width={16}
              height={16}
            />
          </span>
        </Link>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          <span
            className={cn(
              "block h-0.5 w-6 bg-white transition-transform duration-200",
              mobileOpen && "translate-y-2 rotate-45"
            )}
          />
          <span
            className={cn(
              "block h-0.5 w-6 bg-white transition-opacity duration-200",
              mobileOpen && "opacity-0"
            )}
          />
          <span
            className={cn(
              "block h-0.5 w-6 bg-white transition-transform duration-200",
              mobileOpen && "-translate-y-2 -rotate-45"
            )}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-black/95 px-6 py-6 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={navLinkClasses}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {dropdownPages.flatMap((section) =>
              section.links.map((link) => (
                <li key={`mobile-${section.heading}-${link.label}`}>
                  <Link
                    href={link.href}
                    className={navLinkClasses}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))
            )}
          </ul>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-[80px] border-2 border-white bg-white px-6 py-3"
            onClick={() => setMobileOpen(false)}
          >
            <span className="font-mono text-[12px] uppercase tracking-[1px] text-black">
              Get Started
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c0392b]">
              <Image
                src="/images/button-arrow.svg"
                alt=""
                width={16}
                height={16}
              />
            </span>
          </Link>
        </div>
      )}
    </nav>
  );
}

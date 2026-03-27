"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing-plan" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav
      className="absolute top-0 z-[1000] w-full py-4"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-10 px-4">
        {/* Left box */}
        <div className="flex items-center gap-20 rounded-[10px] bg-white px-4 py-3">
          {/* Logo */}
          <Link href="/" aria-label="Home">
            <Image
              src="/images/nav-logo.svg"
              alt="Cloudify logo"
              width={137}
              height={34}
              priority
            />
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "font-mono text-base uppercase text-[#c9685f] transition-opacity hover:opacity-80",
                    pathname === link.href && "underline underline-offset-4"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {/* All Pages dropdown button */}
            <li>
              <button
                type="button"
                className="flex items-center gap-1 font-mono text-base uppercase text-[#c9685f] transition-opacity hover:opacity-80"
                aria-haspopup="true"
                aria-expanded="false"
              >
                All Pages
                <Image
                  src="/images/chevron-down-nav.svg"
                  alt=""
                  width={14}
                  height={14}
                  aria-hidden="true"
                />
              </button>
            </li>
          </ul>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-white md:hidden"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          <span className="sr-only">
            {mobileMenuOpen ? "Close menu" : "Open menu"}
          </span>
          {mobileMenuOpen ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#c9685f"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#c9685f"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          )}
        </button>

        {/* Get Started button (desktop) */}
        <Link
          href="/contact-us"
          className="group hidden items-center gap-2 rounded-full border-2 border-white bg-white py-2 pr-2 pl-6 font-[var(--font-instrument-serif)] text-base text-black transition-colors hover:bg-transparent hover:text-white md:inline-flex"
        >
          Get Started
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c9685f]">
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

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="mx-4 mt-2 rounded-[10px] bg-white p-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "font-mono text-base uppercase text-[#c9685f] transition-opacity hover:opacity-80",
                    pathname === link.href && "underline underline-offset-4"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="flex items-center gap-1 font-mono text-base uppercase text-[#c9685f] transition-opacity hover:opacity-80"
                aria-haspopup="true"
                aria-expanded="false"
              >
                All Pages
                <Image
                  src="/images/chevron-down-nav.svg"
                  alt=""
                  width={14}
                  height={14}
                  aria-hidden="true"
                />
              </button>
            </li>
          </ul>
          <Link
            href="/contact-us"
            className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-[#c9685f] bg-white py-2 pr-2 pl-6 font-[var(--font-instrument-serif)] text-base text-black transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Started
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c9685f]">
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
      )}
    </nav>
  );
}

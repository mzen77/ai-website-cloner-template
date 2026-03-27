import Image from "next/image";
import Link from "next/link";

const contactInfo = [
  "+234-83839-0009",
  "Suppor@widflow.com",
  "",
  "Houston, TX",
  "456 Sunshine Blvd, Suite 210",
  "Los Angeles, CA 90017",
] as const;

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
] as const;

const utilityLinks = [
  { label: "404", href: "/404" },
  { label: "Style Guide", href: "/style-guide" },
  { label: "License", href: "/license" },
  { label: "Password", href: "/password" },
  { label: "Changelog", href: "/changelog" },
] as const;

export function FooterSection() {
  return (
    <footer
      className="relative bg-cover bg-center pt-[112px]"
      style={{
        backgroundImage: "url('/images/footer-bg.webp')",
        minHeight: 760,
      }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Top Row */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Left: Logo + Button */}
          <div className="flex flex-col items-start gap-6">
            <Image
              src="/images/footer-icon.svg"
              alt="Cloudify"
              width={40}
              height={40}
            />
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-black px-5 py-3 font-mono text-[12px] uppercase tracking-[1px] text-white transition-opacity hover:opacity-80"
              style={{ fontFamily: "'Geist Mono', monospace" }}
            >
              Get Started
              <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-red-500">
                <Image
                  src="/images/button-arrow.svg"
                  alt=""
                  width={12}
                  height={12}
                />
              </span>
            </Link>
          </div>

          {/* Center: Contact Info */}
          <div className="flex flex-col gap-1">
            {contactInfo.map((line, i) =>
              line === "" ? (
                <div key={i} className="h-4" />
              ) : (
                <span
                  key={i}
                  className="font-mono text-[12px] uppercase tracking-[1px] text-black"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                >
                  {line}
                </span>
              )
            )}
          </div>

          {/* Right: Link Columns */}
          <div className="flex gap-16">
            {/* Pages */}
            <div className="flex flex-col gap-3">
              <span
                className="font-mono text-[12px] font-bold uppercase tracking-[1px] text-black"
                style={{ fontFamily: "'Geist Mono', monospace" }}
              >
                Pages
              </span>
              {pageLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-[12px] uppercase tracking-[1px] text-black transition-colors hover:text-[#888]"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Utility Pages */}
            <div className="flex flex-col gap-3">
              <span
                className="font-mono text-[12px] font-bold uppercase tracking-[1px] text-black"
                style={{ fontFamily: "'Geist Mono', monospace" }}
              >
                Utility Pages
              </span>
              {utilityLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-[12px] uppercase tracking-[1px] text-black transition-colors hover:text-[#888]"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Large Footer Logo */}
        <div className="mt-16 flex justify-center">
          <Image
            src="/images/footer-logo.svg"
            alt="Cloudify"
            width={1200}
            height={200}
            className="w-full max-w-full"
          />
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-black/10 py-6 text-center">
          <p
            className="font-mono text-[12px] tracking-[1px] text-[#888]"
            style={{ fontFamily: "'Geist Mono', monospace" }}
          >
            Made By Widflow -{" "}
            <Link href="/license" className="underline hover:text-black">
              License
            </Link>{" "}
            | Powered By Webflow
          </p>
        </div>
      </div>
    </footer>
  );
}

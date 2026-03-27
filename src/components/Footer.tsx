import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/project" },
  { label: "Contact", href: "/contact-us" },
] as const;

const utilityLinks = [
  { label: "404", href: "/404" },
  { label: "Style Guide", href: "/utility-pages/style-guide" },
  { label: "License", href: "/utility-pages/license" },
  { label: "Password", href: "/401" },
  { label: "Changelog", href: "/utility-pages/change-log" },
] as const;

export function Footer() {
  return (
    <footer
      className="bg-cover bg-center"
      style={{
        paddingTop: 112,
        backgroundImage: "url('/images/footer-bg.webp')",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Top area: logo + CTA */}
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <Link href="/" aria-label="Home">
            <Image
              src="/images/footer-icon.svg"
              alt="Widflow logo"
              width={48}
              height={48}
              className="h-12 w-12"
            />
          </Link>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-sm font-medium text-black transition-opacity hover:opacity-90"
          >
            Get Started
            <ArrowUpRight className="size-4 text-[#c9685f]" />
          </Link>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-white/20" />

        {/* Contact Info Row */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-white/60">
              Phone
            </p>
            <a
              href="tel:+23483839-0009"
              className="font-mono text-sm text-white transition-opacity hover:opacity-70"
            >
              +234-83839-0009
            </a>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-white/60">
              Email
            </p>
            <a
              href="mailto:Suppor@widflow.com"
              className="font-mono text-sm text-white transition-opacity hover:opacity-70"
            >
              Suppor@widflow.com
            </a>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-white/60">
              Address
            </p>
            <p className="font-mono text-sm text-white">
              Houston, TX 456 Sunshine Blvd, Suite 210 Los Angeles, CA 90017
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-white/20" />

        {/* Footer Links */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Pages column */}
          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-white/60">
              Pages
            </h4>
            <ul className="space-y-3">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-mono text-sm text-white transition-opacity hover:opacity-70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Utility column */}
          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-white/60">
              Utility Pages
            </h4>
            <ul className="space-y-3">
              {utilityLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-mono text-sm text-white transition-opacity hover:opacity-70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Large decorative footer logo */}
        <div className="mt-16 w-full overflow-hidden">
          <Image
            src="/images/footer-logo-large.svg"
            alt="Widflow decorative logo"
            width={1280}
            height={200}
            className="w-full object-contain"
          />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-8 border-t border-white/20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row md:px-10">
          <p className="font-mono text-xs text-white/60">
            Made By{" "}
            <span className="text-white">Widflow</span>
            {" - "}
            <Link
              href="/utility-pages/license"
              className="text-white transition-opacity hover:opacity-70"
            >
              License
            </Link>
            {" | Powered By "}
            <a
              href="https://webflow.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white transition-opacity hover:opacity-70"
            >
              Webflow
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

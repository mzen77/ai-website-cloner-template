import Image from "next/image";
import Link from "next/link";

export function CTASection() {
  return (
    <section
      className="bg-cover bg-center py-[112px]"
      style={{ backgroundImage: "url('/images/cta-bg.webp')" }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <div
          className="flex flex-col items-center gap-4 rounded-[40px] bg-cover bg-center px-[15px] py-[120px] text-center"
          style={{ backgroundImage: "url('/images/cta-bg-2.webp')" }}
        >
          {/* Label */}
          <div className="flex items-center gap-2">
            <span className="block h-[6px] w-[6px] rounded-full bg-white" />
            <span
              className="font-mono text-[12px] uppercase tracking-[1px] text-white"
              style={{ fontFamily: "'Geist Mono', monospace" }}
            >
              Get Started
            </span>
          </div>

          {/* Title */}
          <h2
            className="max-w-[700px] text-[48px] font-normal text-white"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            We&apos;re overjoyed to design your next masterpiece
          </h2>

          {/* Description */}
          <p
            className="max-w-[600px] font-mono text-[12px] uppercase leading-[1.6] tracking-[1px] text-white/70"
            style={{ fontFamily: "'Geist Mono', monospace" }}
          >
            Cloudify focuses on what truly matters—user needs, business goals,
            and long-term growth. Every decision is intentional, ensuring our
            solutions perform
          </p>

          {/* Button */}
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 font-mono text-[12px] uppercase tracking-[1px] text-black transition-opacity hover:opacity-90"
            style={{ fontFamily: "'Geist Mono', monospace" }}
          >
            Star your project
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
      </div>
    </section>
  );
}

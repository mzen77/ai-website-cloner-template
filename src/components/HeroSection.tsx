import Image from "next/image";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="w-full bg-white" style={{ height: 880 }}>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .hero-animate {
          opacity: 0;
          animation: fadeInUp 0.8s ease forwards;
        }
        .hero-animate-delay-1 { animation-delay: 0.2s; }
        .hero-animate-delay-2 { animation-delay: 0.4s; }
        .hero-animate-delay-3 { animation-delay: 0.6s; }
        .hero-animate-delay-4 { animation-delay: 0.8s; }
      `}</style>

      {/* Inner Wrapper */}
      <div
        className={cn(
          "relative mx-3 overflow-hidden bg-cover bg-center"
        )}
        style={{
          backgroundImage: "url(/images/hero-bg.webp)",
          borderRadius: 20,
          height: 856,
          paddingTop: 480,
        }}
      >
        {/* Content */}
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between px-3 h-full">
          {/* Titles */}
          <div>
            <h1
              className={cn(
                "hero-animate hero-animate-delay-1",
                "font-sans text-white"
              )}
              style={{
                fontSize: 80,
                fontWeight: 400,
                lineHeight: "88px",
              }}
            >
              Build Scale and Secure Your
            </h1>
            <h1
              className={cn(
                "hero-animate hero-animate-delay-2",
                "font-sans text-white"
              )}
              style={{
                fontSize: 80,
                fontWeight: 400,
                lineHeight: "88px",
              }}
            >
              Cloud&mdash;Without Complexity
            </h1>
          </div>

          {/* Bottom Row: Button + Description */}
          <div className="flex items-end justify-between pb-10">
            {/* Get Started Button */}
            <a
              href="#"
              className={cn(
                "hero-animate hero-animate-delay-3",
                "group inline-flex items-center gap-2 border-2 border-white bg-white text-black",
                "font-mono uppercase tracking-[1px]"
              )}
              style={{
                fontSize: 12,
                padding: "8px 8px 8px 24px",
                borderRadius: 80,
              }}
            >
              <span className="relative overflow-hidden inline-block h-[20.8px]">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  Get Started
                </span>
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  Get Started
                </span>
              </span>
              <span
                className="flex items-center justify-center rounded-full bg-[#c0392b]"
                style={{ width: 36, height: 36 }}
              >
                <Image
                  src="/images/button-arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="invert"
                />
              </span>
            </a>

            {/* Description */}
            <p
              className={cn(
                "hero-animate hero-animate-delay-4",
                "max-w-[470px] font-mono uppercase tracking-[1px] text-white"
              )}
              style={{
                fontSize: 12,
                lineHeight: "20.8px",
              }}
            >
              Cloudify helps businesses manage, optimize, and scale their cloud
              infrastructure effortlessly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

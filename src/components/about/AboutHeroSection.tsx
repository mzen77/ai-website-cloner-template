import Image from "next/image";

const TEXT_ITEMS = [
  {
    icon: "/images/text-icon-1.svg",
    text: "Empowering brands with technology",
  },
  {
    icon: "/images/text-icon-3.svg",
    text: "Delivering innovative solutions",
  },
  {
    icon: "/images/text-icon-2.svg",
    text: "Turning ideas into seamless digital experiences.",
  },
  {
    icon: "/images/text-icon-4.svg",
    text: "Strategies that fit your unique business needs.",
  },
] as const;

const STATS = [
  { value: "58k", label: "Monthly Visitors" },
  { value: "82%", label: "Growth Rate" },
  { value: "16k", label: "Email Subscribers" },
] as const;

export function AboutHeroSection() {
  return (
    <section className="bg-[#eae4dc] pt-32 pb-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Top content area */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Left: Title */}
          <div className="max-w-[680px]">
            <h1
              className="font-sans font-normal text-black"
              style={{ fontSize: "80px", lineHeight: "88px" }}
            >
              Build Customized Solutions Business
            </h1>
          </div>

          {/* Right: Stars + testimonial quote */}
          <div className="flex max-w-[400px] flex-col gap-6">
            {/* Stars row */}
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Image
                  key={i}
                  src="/images/star-icon.svg"
                  alt=""
                  width={21}
                  height={20}
                  aria-hidden="true"
                />
              ))}
            </div>

            {/* Quote card */}
            <div className="rounded-[10px] bg-white p-6">
              <p className="mb-4 font-mono text-[13px] uppercase leading-relaxed tracking-wide text-black/80">
                &ldquo;Rendani completely transformed the way we operate. Their
                customized solutions helped streamline our workflow and improved
                user engagement dramatically!&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/author-image-2.webp"
                  alt="Matthew Rogers"
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-mono text-[12px] font-medium uppercase tracking-wide text-black">
                    Matthew Rogers
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-wide text-black/50">
                    Product Manager
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <p className="mt-8 font-mono text-[14px] uppercase tracking-wider text-black/70">
          Rapid Response Times to Customers
        </p>

        {/* 2x2 text items grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-[600px]">
          {TEXT_ITEMS.map((item) => (
            <div key={item.text} className="flex items-start gap-3">
              <Image
                src={item.icon}
                alt=""
                width={24}
                height={24}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="font-mono text-[12px] uppercase leading-relaxed tracking-wide text-black/80">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Large image */}
        <div className="mt-14 overflow-hidden rounded-[10px]">
          <Image
            src="/images/about-large-image.webp"
            alt="About Cloudify - team working together"
            width={1280}
            height={600}
            className="h-auto w-full object-cover"
            priority
          />
        </div>

        {/* Stats counters */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-16 md:justify-start">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="font-sans font-normal text-black"
                style={{ fontSize: "64px", lineHeight: "70px" }}
              >
                {stat.value}
              </p>
              <p className="mt-2 font-mono text-[12px] uppercase tracking-wider text-black/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

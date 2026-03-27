import Image from "next/image";

const TEXT_ITEMS_LEFT = [
  {
    icon: "/images/text-icon-1.svg",
    text: "Empowering brands with technology",
  },
  {
    icon: "/images/text-icon-2.svg",
    text: "Turning ideas into seamless digital experiences.",
  },
] as const;

const TEXT_ITEMS_RIGHT = [
  {
    icon: "/images/text-icon-3.svg",
    text: "Delivering innovative solutions",
  },
  {
    icon: "/images/text-icon-4.svg",
    text: "Strategies that fit your unique business needs.",
  },
] as const;

const STATS = [
  { value: "58k", label: "Monthly visitors" },
  { value: "82%", label: "Return rate" },
  { value: "16k", label: "Monthly page views" },
  { value: "3,800", label: "Email subscribers" },
] as const;

export function AboutHeroSection() {
  return (
    <section className="pt-[200px] pb-[64px]">
      <div className="mx-auto max-w-[1310px] px-[15px]">
        {/* Top content: title left, stars+quote right */}
        <div className="mb-[64px] flex items-start justify-between gap-[24px]">
          {/* Left: Title */}
          <div className="max-w-[526px]">
            <h2
              className="font-serif font-normal text-black"
              style={{
                fontSize: "72px",
                lineHeight: "79.2px",
                letterSpacing: "-0.544px",
              }}
            >
              Build Customized Solutions Business
            </h2>
          </div>

          {/* Right: Stars + quote + author */}
          <div className="flex max-w-[480px] flex-col gap-[24px]">
            {/* Stars row */}
            <div className="flex items-center gap-[4px]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Image
                  key={i}
                  src="/images/star-icon.svg"
                  alt=""
                  width={21}
                  height={22}
                  aria-hidden="true"
                />
              ))}
            </div>

            {/* Quote text */}
            <p
              className="max-w-[450px] font-mono uppercase text-[#595959]"
              style={{
                fontSize: "16px",
                lineHeight: "22.4px",
                letterSpacing: "-0.544px",
              }}
            >
              &ldquo;Rendani completely transformed the way we operate. Their
              customized solutions helped streamline our workflow and improved
              user engagement dramatically ! &rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-[24px]">
              <Image
                src="/images/author-image-2.webp"
                alt="Matthew Rogers"
                width={56}
                height={56}
                className="size-[56px] object-cover"
              />
              <div>
                <div
                  className="font-serif text-black"
                  style={{ fontSize: "24px", lineHeight: "31.2px" }}
                >
                  Matthew Rogers
                </div>
                <div
                  className="font-mono uppercase text-black"
                  style={{
                    fontSize: "16px",
                    lineHeight: "22.4px",
                    letterSpacing: "-0.544px",
                  }}
                >
                  Product Manager
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Text items area */}
        <div className="flex flex-col gap-[32px]">
          {/* Subtitle */}
          <div>
            <div
              className="font-serif text-black"
              style={{ fontSize: "32px", lineHeight: "41.6px" }}
            >
              Rapid Response Times to Customers
            </div>
          </div>

          {/* Text items - 2 columns */}
          <div className="mb-[64px] flex gap-[64px]">
            {/* Left column */}
            <div className="flex flex-col gap-[16px]">
              {TEXT_ITEMS_LEFT.map((item) => (
                <div key={item.text} className="flex items-center gap-[8px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <p
                    className="font-mono uppercase text-black"
                    style={{
                      fontSize: "16px",
                      lineHeight: "22.4px",
                      letterSpacing: "-0.544px",
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-[16px]">
              {TEXT_ITEMS_RIGHT.map((item) => (
                <div key={item.text} className="flex items-center gap-[8px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <p
                    className="font-mono uppercase text-black"
                    style={{
                      fontSize: "16px",
                      lineHeight: "22.4px",
                      letterSpacing: "-0.544px",
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Large image */}
        <div className="mb-[48px] overflow-hidden rounded-[10px]">
          <Image
            src="/images/about-large-image.webp"
            alt="About Cloudify - team working together"
            width={1280}
            height={700}
            className="h-[700px] w-full object-cover"
            priority
          />
        </div>

        {/* Stats counters */}
        <div
          className="grid items-center justify-between"
          style={{
            gridTemplateColumns: "272px 272px 272px 272px",
            gap: "64px",
          }}
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              {/* Divider */}
              <div className="h-[0.5px] bg-black/40" />
              {/* Counter */}
              <div className="mt-[24px] flex flex-col items-start justify-center gap-[8px]">
                <div
                  className="font-serif text-black"
                  style={{
                    fontSize: "48px",
                    lineHeight: "48px",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  className="font-mono uppercase text-black"
                  style={{
                    fontSize: "16px",
                    lineHeight: "22.4px",
                    letterSpacing: "-0.544px",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

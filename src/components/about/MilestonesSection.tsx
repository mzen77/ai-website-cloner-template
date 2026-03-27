import Image from "next/image";

const MILESTONES = [
  {
    year: "2026",
    title: "Site of the day / No-Code honor",
    icon: "/images/milestones-icon-1.svg",
  },
  {
    year: "2025",
    title: "Red dot design awards",
    icon: "/images/milestones-icon-2.svg",
  },
  {
    year: "2024",
    title: "Site of the month / Honorable mention",
    icon: "/images/milestones-icon-3.svg",
  },
  {
    year: "2023",
    title: "Site of the year / No-Code honor",
    icon: "/images/milestones-icon-4.svg",
  },
  {
    year: "2022",
    title: "Site of the month",
    icon: "/images/milestones-icon-5.svg",
  },
] as const;

export function MilestonesSection() {
  return (
    <section className="bg-white py-[112px]">
      <div className="mx-auto max-w-[1310px] px-[15px]">
        {/* Title area */}
        <div className="mb-[64px]">
          {/* Section label */}
          <div className="mb-[16px] flex items-center gap-[12px]">
            <div className="size-[6px] rounded-full bg-black" />
            <div
              className="font-mono text-black"
              style={{ fontSize: "20px", lineHeight: "26px" }}
            >
              Celebrating Milestones
            </div>
          </div>

          {/* Title */}
          <h2
            className="font-serif font-normal text-black"
            style={{
              fontSize: "56px",
              lineHeight: "61.6px",
              letterSpacing: "-0.544px",
            }}
          >
            Successes That Define Our Journey
          </h2>
        </div>

        {/* Content: image left, timeline right */}
        <div className="flex gap-[20px]">
          {/* Image */}
          <div className="w-[362px] shrink-0 overflow-hidden">
            <Image
              src="/images/milestones-image.webp"
              alt="Milestones"
              width={362}
              height={424}
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Timeline */}
          <div className="flex-1">
            {/* Copyright text */}
            <div
              className="mb-[16px] font-mono uppercase text-[#595959]"
              style={{
                fontSize: "16px",
                lineHeight: "22.4px",
                letterSpacing: "-0.544px",
              }}
            >
              (&copy;2015-29)
            </div>

            {/* Milestone cards */}
            {MILESTONES.map((milestone) => (
              <div
                key={milestone.year + milestone.title}
                className="flex items-center justify-between gap-[20px] border-b border-black/60 py-[32px]"
              >
                {/* Left: icon + description */}
                <div className="flex items-center gap-[112px]">
                  <div className="w-[100px] shrink-0">
                    <Image
                      src={milestone.icon}
                      alt=""
                      width={100}
                      height={21}
                      className="h-auto w-[100px]"
                      aria-hidden="true"
                    />
                  </div>
                  <div
                    className="font-serif text-black"
                    style={{
                      fontSize: "16px",
                      lineHeight: "20.8px",
                    }}
                  >
                    {milestone.title}
                  </div>
                </div>

                {/* Right: year */}
                <p
                  className="shrink-0 font-mono uppercase text-[#595959]"
                  style={{
                    fontSize: "16px",
                    lineHeight: "22.4px",
                    letterSpacing: "-0.544px",
                  }}
                >
                  {milestone.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

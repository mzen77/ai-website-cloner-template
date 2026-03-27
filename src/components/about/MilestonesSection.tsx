import Image from "next/image";

const MILESTONES = [
  {
    year: "2026",
    title: "Site of the day / No-Code honor",
    subtitle: "(©2015-29)",
    icon: "/images/milestones-icon-1.svg",
  },
  {
    year: "2025",
    title: "Red dot design awards",
    subtitle: "",
    icon: "/images/milestones-icon-2.svg",
  },
  {
    year: "2024",
    title: "Site of the month / Honorable mention",
    subtitle: "",
    icon: "/images/milestones-icon-3.svg",
  },
  {
    year: "2023",
    title: "Site of the year / No-Code honor",
    subtitle: "",
    icon: "/images/milestones-icon-4.svg",
  },
  {
    year: "2021",
    title: "Best digital agency nomination",
    subtitle: "",
    icon: "/images/milestones-icon-5.svg",
  },
] as const;

export function MilestonesSection() {
  return (
    <section className="bg-black py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section label */}
        <div className="section-label white mb-6 text-white">
          Celebrating Milestones
        </div>

        {/* Title */}
        <h2
          className="mb-14 max-w-[700px] font-sans font-normal text-white"
          style={{
            fontSize: "72px",
            lineHeight: "79.2px",
            letterSpacing: "-0.544px",
          }}
        >
          Successes That Define Our Journey
        </h2>

        {/* Content: image left, timeline right */}
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start">
          {/* Image */}
          <div className="shrink-0 overflow-hidden rounded-[10px] lg:w-[45%]">
            <Image
              src="/images/milestones-image.webp"
              alt="Milestones"
              width={560}
              height={600}
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Timeline */}
          <div className="flex-1">
            {MILESTONES.map((milestone, index) => (
              <div
                key={milestone.year + milestone.title}
                className={`flex items-start gap-5 py-6 ${
                  index < MILESTONES.length - 1
                    ? "border-b border-white/10"
                    : ""
                }`}
              >
                {/* Icon */}
                <Image
                  src={milestone.icon}
                  alt=""
                  width={40}
                  height={40}
                  className="mt-1 shrink-0"
                  aria-hidden="true"
                />

                {/* Text */}
                <div className="flex-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                    {milestone.year}
                  </p>
                  <p className="mt-1 font-sans text-[20px] font-normal text-white">
                    {milestone.subtitle && (
                      <span className="mr-1 text-white/60">
                        {milestone.subtitle}
                      </span>
                    )}
                    {milestone.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

const TEAM_MEMBERS = [
  {
    name: "Benjamin Walker",
    role: "Marketing Director",
    image: "/images/team-image-1.webp",
  },
  {
    name: "Benjamin Walker",
    role: "Marketing Director",
    image: "/images/team-image-2.webp",
  },
  {
    name: "Benjamin Walker",
    role: "Marketing Director",
    image: "/images/team-image-3.webp",
  },
  {
    name: "Benjamin Walker",
    role: "Marketing Director",
    image: "/images/team-image-4.webp",
  },
] as const;

export function TeamSection() {
  return (
    <section className="bg-white py-[112px]">
      <div className="mx-auto max-w-[1310px] px-[15px]">
        {/* Title box */}
        <div className="mb-[64px] flex items-start justify-between gap-[24px]">
          {/* Left */}
          <div className="max-w-[680px]">
            {/* Section label */}
            <div className="mb-[16px] flex items-center gap-[12px]">
              <div className="size-[6px] rounded-full bg-black" />
              <div
                className="font-mono text-black"
                style={{ fontSize: "20px", lineHeight: "26px" }}
              >
                Our Team Member
              </div>
            </div>

            {/* Title */}
            <h2
              className="font-serif font-normal text-black"
              style={{
                fontSize: "72px",
                lineHeight: "79.2px",
                letterSpacing: "-0.544px",
              }}
            >
              Minds That Build Meaningful Experiences
            </h2>
          </div>

          {/* Right: description */}
          <div className="w-[480px] max-w-[480px] shrink-0">
            <p
              className="font-mono uppercase text-[#595959]"
              style={{
                fontSize: "16px",
                lineHeight: "22.4px",
                letterSpacing: "-0.544px",
              }}
            >
              Our team is a blend of creative thinkers, skilled developers, and
              strategic innovators dedicated to delivering customized solutions.
            </p>
          </div>
        </div>

        {/* Team member cards */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: "296px 296px 296px 296px",
            gap: "32px",
          }}
        >
          {TEAM_MEMBERS.map((member, index) => (
            <div key={index} className="group">
              {/* Image box */}
              <div className="overflow-hidden rounded-[10px]">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={296}
                  height={370}
                  className="w-[296px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Name + role */}
              <div className="mt-[24px]">
                <div
                  className="font-mono text-black"
                  style={{
                    fontSize: "24px",
                    lineHeight: "31.2px",
                  }}
                >
                  {member.name}
                </div>
                <div
                  className="font-mono uppercase text-[#595959]"
                  style={{
                    fontSize: "16px",
                    lineHeight: "22.4px",
                    letterSpacing: "-0.544px",
                  }}
                >
                  {member.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

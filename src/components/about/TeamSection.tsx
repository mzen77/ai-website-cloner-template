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
    <section className="bg-[#eae4dc] py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section label */}
        <div className="section-label mb-6">Our Team Member</div>

        {/* Title */}
        <h2
          className="mb-6 max-w-[700px] font-sans font-normal text-black"
          style={{
            fontSize: "72px",
            lineHeight: "79.2px",
            letterSpacing: "-0.544px",
          }}
        >
          Minds That Build Meaningful Experiences
        </h2>

        {/* Description */}
        <p className="mb-14 max-w-[600px] font-mono text-[12px] uppercase leading-relaxed tracking-wider text-black/70">
          Our team is a blend of creative thinkers, skilled developers, and
          strategic innovators dedicated to delivering customized solutions.
        </p>

        {/* Team member cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, index) => (
            <div key={index} className="group">
              <div className="overflow-hidden rounded-[10px]">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={300}
                  height={380}
                  className="h-[380px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <p className="font-sans text-[20px] font-normal text-black">
                  {member.name}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-black/50">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

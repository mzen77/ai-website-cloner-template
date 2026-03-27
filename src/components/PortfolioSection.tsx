import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const projects = [
  {
    image: "/images/project-image-1.webp",
    category: "SEO Marketing & Social Media Marketing",
    title: "Toward Smarter Business Decisions",
    href: "/project-post/toward-smarter-business-decisions",
  },
  {
    image: "/images/portfolio-image-2.webp",
    category: "Advertisement & SEO Marketing",
    title: "Consulting Solutions for Real Growth",
    href: "/project-post/consulting-solutions-for-real-growth",
  },
  {
    image: "/images/project-image-3.webp",
    category: "Email Marketing & Advertisement",
    title: "Where Challenges Become Opportunities",
    href: "/project-post/where-challenges-become-opportunities",
  },
  {
    image: "/images/portfolio-image-4.webp",
    category: "Packaging & Social Media Marketing",
    title: "Transforming Challenges Into Opportunities",
    href: "/project-post/transforming-challenges-into-opportunities",
  },
] as const;

export function PortfolioSection() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Top: Title + Description + Button */}
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          {/* Left side */}
          <div className="lg:w-[60%]">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[1px]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-black" />
              Portfolio
            </div>
            <h2
              className={cn(
                "mt-4 font-sans text-[72px] font-normal leading-[79.2px] tracking-[-0.544px]",
                "max-lg:text-[48px] max-lg:leading-[54px]"
              )}
            >
              Showcasing Our Most Innovative Work
            </h2>
          </div>

          {/* Right side */}
          <div className="flex flex-col items-start gap-6 lg:w-[35%] lg:items-end">
            <p className="font-mono text-xs uppercase leading-relaxed tracking-[1px] text-[#888] lg:text-right">
              Cloudify helps businesses manage, optimize, and scale their cloud
              infrastructure effortlessly.
            </p>
            <Link
              href="#"
              className="inline-flex items-center gap-3 rounded-[80px] border-2 border-black bg-transparent px-5 py-2.5 font-mono text-xs uppercase tracking-[1px] transition-colors hover:bg-black hover:text-white"
            >
              View all Project
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500">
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

        {/* Project Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Link key={project.href} href={project.href} className="group">
              <div className="h-[280px] overflow-hidden rounded-[10px]">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={640}
                  height={280}
                  className="h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-105"
                />
              </div>
              <p className="mt-4 font-mono text-xs uppercase tracking-[1px] text-[#888]">
                {project.category}
              </p>
              <h3 className="mt-2 font-sans text-[28px] font-normal">
                {project.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

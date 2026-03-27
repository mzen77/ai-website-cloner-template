import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const blogPosts = [
  {
    image: "/images/blog-home-image-1.webp",
    category: "{ Customized Solutions }",
    date: "December 30, 2025",
    title: "Maximizing Productivity in Remote Work",
    slug: "maximizing-productivity-in-remote-work",
  },
  {
    image: "/images/blog-home-image-2.webp",
    category: "{ Digital Strategy }",
    date: "December 30, 2025",
    title: "Building Customized Solutions for Modern Businesses",
    slug: "building-customized-solutions-for-modern-businesses",
  },
  {
    image: "/images/blog-home-image-3.webp",
    category: "{ UI/UX Design }",
    date: "December 30, 2025",
    title: "Experienced and collaborative team",
    slug: "experienced-and-collaborative-team",
  },
] as const;

export function BlogSection() {
  return (
    <section className="pt-[112px] pb-[60px]">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          {/* Left side */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="block h-[6px] w-[6px] rounded-full bg-black" />
              <span className="font-mono text-[12px] uppercase tracking-[1px]">
                Our Blog
              </span>
            </div>
            <h2
              className={cn(
                "max-w-[700px] font-serif text-[72px] font-normal leading-[79.2px]",
                "tracking-[-0.544px]"
              )}
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Cloud Knowledge That Powers Smarter Decisions
            </h2>
          </div>

          {/* Right side */}
          <div className="flex flex-col items-start gap-6 lg:items-end lg:text-right">
            <p
              className="max-w-[400px] font-mono text-[12px] uppercase leading-[1.6] tracking-[1px] text-[#888]"
              style={{ fontFamily: "'Geist Mono', monospace" }}
            >
              Stay updated with expert perspectives, industry trends, and
              actionable ideas designed to help businesses grow smarter.
            </p>
            <Link
              href="/blog"
              className={cn(
                "inline-flex items-center gap-3 rounded-full border border-black",
                "px-5 py-3 font-mono text-[12px] uppercase tracking-[1px]",
                "transition-colors hover:bg-black hover:text-white"
              )}
              style={{ fontFamily: "'Geist Mono', monospace" }}
            >
              View all Blog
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

        {/* Blog Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog-post/${post.slug}`}
              className="group block"
            >
              <div className="overflow-hidden rounded-[10px]">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[400ms] group-hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-center gap-4">
                <span
                  className="font-mono text-[12px] tracking-[1px] text-[#888]"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                >
                  {post.category}
                </span>
                <span
                  className="font-mono text-[12px] tracking-[1px] text-[#888]"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                >
                  {post.date}
                </span>
              </div>
              <h3
                className="mt-2 text-[24px] font-normal"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                {post.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

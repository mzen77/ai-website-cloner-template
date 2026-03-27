import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { FooterSection } from "@/components/FooterSection";
import { blogPosts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blog - Cloudify",
  description:
    "Perspectives on design, tech, and innovation. Stay updated with expert insights, practical tips, and the latest industry trends from Cloudify.",
  openGraph: {
    title: "Blog - Cloudify",
    description:
      "Perspectives on design, tech, and innovation from Cloudify.",
    images: ["/seo/og-image.webp"],
    type: "website",
  },
};

function BlogCard({
  post,
  variant = "large",
}: {
  post: (typeof blogPosts)[number];
  variant?: "large" | "small" | "centered";
}) {
  return (
    <Link
      href={`/blog-post/${post.slug}`}
      className="group block"
    >
      <div className="flex flex-col gap-[16px]">
        {/* Image */}
        <div className="overflow-hidden rounded-[10px]">
          <Image
            src={post.image}
            alt={post.title}
            width={800}
            height={600}
            className="w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-105"
            style={{
              aspectRatio:
                variant === "large"
                  ? "696 / 596"
                  : variant === "small"
                    ? "552 / 365"
                    : "530 / 350",
            }}
          />
        </div>

        {/* Info row */}
        <div className="flex flex-wrap items-center gap-x-[16px]">
          <span
            className="font-mono text-[16px] uppercase leading-[22.4px] text-black"
            style={{ letterSpacing: "-0.544px" }}
          >
            {"{ "}
            {post.category}
            {" }"}
          </span>
          <span
            className="font-mono text-[18px] leading-[25.2px]"
            style={{ color: "#595959" }}
          >
            {post.date}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-serif text-[40px] leading-[52px] text-black max-md:text-[28px] max-md:leading-[36px]"
          style={{ letterSpacing: "-1px" }}
        >
          {post.title}
        </h3>
      </div>
    </Link>
  );
}

export default function BlogPage() {
  // Distribute posts into the alternating layout pattern
  // Pattern: Row1(large+small), Row2(centered), Row3(small+large), Row4(centered), Row5(large+small)...
  const rows: { type: "pair" | "centered" | "pair-reversed"; posts: (typeof blogPosts)[number][] }[] =
    [];

  let i = 0;
  let rowIndex = 0;
  while (i < blogPosts.length) {
    const pattern = rowIndex % 4;
    if (pattern === 0) {
      // large left + small right
      rows.push({ type: "pair", posts: blogPosts.slice(i, i + 2) });
      i += 2;
    } else if (pattern === 1) {
      // centered single
      rows.push({ type: "centered", posts: blogPosts.slice(i, i + 1) });
      i += 1;
    } else if (pattern === 2) {
      // small left + large right (reversed)
      rows.push({ type: "pair-reversed", posts: blogPosts.slice(i, i + 2) });
      i += 2;
    } else {
      // centered single
      rows.push({ type: "centered", posts: blogPosts.slice(i, i + 1) });
      i += 1;
    }
    rowIndex++;
  }

  return (
    <main>
      <Navbar />

      {/* Main Section */}
      <section
        className="pt-[200px] pb-[112px] max-md:pt-[140px] max-md:pb-[64px]"
      >
        <div
          className="mx-auto max-w-[1310px] px-[15px]"
        >
          {/* Title Box */}
          <div
            className="mb-[64px] flex flex-col items-start gap-[16px] max-md:mb-[40px]"
            style={{ maxWidth: 570 }}
          >
            {/* Section label */}
            <div className="section-label">
              Our Blog
            </div>

            {/* Heading */}
            <h2
              className="font-serif text-[72px] leading-[79.2px] text-black max-lg:text-[48px] max-lg:leading-[52.8px] max-md:text-[36px] max-md:leading-[40px]"
              style={{ letterSpacing: "-0.544px" }}
            >
              Perspectives on Design, Tech &amp; Innovation
            </h2>
          </div>

          {/* Blog Grid - Alternating Rows */}
          <div className="flex flex-col gap-[64px]">
            {rows.map((row, rowIdx) => {
              if (row.type === "pair" && row.posts.length >= 2) {
                return (
                  <div
                    key={rowIdx}
                    className="flex gap-[32px] max-md:flex-col"
                  >
                    <div className="w-full max-md:w-full" style={{ maxWidth: 696, flex: "0 0 auto" }}>
                      <BlogCard post={row.posts[0]} variant="large" />
                    </div>
                    <div className="w-full max-md:w-full" style={{ maxWidth: 552, flex: "0 0 auto" }}>
                      <BlogCard post={row.posts[1]} variant="small" />
                    </div>
                  </div>
                );
              }

              if (row.type === "pair-reversed" && row.posts.length >= 2) {
                return (
                  <div
                    key={rowIdx}
                    className="flex gap-[32px] max-md:flex-col"
                  >
                    <div className="w-full max-md:w-full" style={{ maxWidth: 552, flex: "0 0 auto" }}>
                      <BlogCard post={row.posts[0]} variant="small" />
                    </div>
                    <div className="w-full max-md:w-full" style={{ maxWidth: 696, flex: "0 0 auto" }}>
                      <BlogCard post={row.posts[1]} variant="large" />
                    </div>
                  </div>
                );
              }

              if (row.type === "centered" && row.posts.length >= 1) {
                return (
                  <div
                    key={rowIdx}
                    className="mx-auto"
                    style={{ maxWidth: 530 }}
                  >
                    <BlogCard post={row.posts[0]} variant="centered" />
                  </div>
                );
              }

              // Fallback for partial rows
              return (
                <div key={rowIdx} className="mx-auto" style={{ maxWidth: 530 }}>
                  {row.posts.map((post) => (
                    <BlogCard key={post.slug} post={post} variant="centered" />
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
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

export default function BlogPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: "url(/images/hero-bg.webp)",
          paddingTop: "160px",
          paddingBottom: "80px",
        }}
      >
        <div className="mx-auto max-w-[1280px] px-6">
          {/* Label */}
          <div className="flex items-center gap-2">
            <span
              className="inline-block size-2 rounded-full"
              style={{ backgroundColor: "#c9685f" }}
            />
            <span className="font-mono text-sm uppercase tracking-wide text-white">
              Our Blog
            </span>
          </div>

          {/* Heading */}
          <h1
            className="mt-4 max-w-[700px] font-serif text-white"
            style={{
              fontSize: "clamp(36px, 5vw, 64px)",
              lineHeight: 1.1,
            }}
          >
            Perspectives on Design, Tech &amp; Innovation
          </h1>
        </div>
      </section>

      {/* Blog Grid */}
      <section style={{ paddingTop: "80px", paddingBottom: "120px" }}>
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
                    height={500}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <span
                    className="inline-block rounded-full border border-current px-3 py-1 font-mono text-xs uppercase tracking-wide"
                    style={{ color: "#595959" }}
                  >
                    {post.category}
                  </span>
                </div>
                <h3
                  className="mt-4 font-serif leading-snug"
                  style={{ fontSize: "24px" }}
                >
                  {post.title}
                </h3>
                <p
                  className="mt-3 font-mono text-sm"
                  style={{ color: "#595959" }}
                >
                  {post.date}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

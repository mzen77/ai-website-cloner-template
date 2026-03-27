"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface BlogPost {
  image: string;
  category: string;
  title: string;
  date: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    image: "/images/blog-image-1.webp",
    category: "Customized Solutions",
    title: "Maximizing Productivity in Remote Work",
    date: "Dec 30 2025",
    slug: "maximizing-productivity-in-remote-work",
  },
  {
    image: "/images/blog-image-2.webp",
    category: "Digital Strategy",
    title: "Building Customized Solutions for Modern Businesses",
    date: "Dec 30 2025",
    slug: "building-customized-solutions-for-modern-businesses",
  },
  {
    image: "/images/blog-image-3.webp",
    category: "UI/UX Design",
    title: "Experienced and collaborative team",
    date: "Dec 30 2025",
    slug: "experienced-and-collaborative-team",
  },
];

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog-post/${post.slug}`} className="group block">
      <div className="overflow-hidden rounded-[10px]">
        <Image
          src={post.image}
          alt={post.title}
          width={800}
          height={500}
          className="w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-105"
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
        className="mt-4 font-serif leading-[41.6px]"
        style={{ fontSize: "32px" }}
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
  );
}

export function BlogSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = cardsRef.current?.children;
    if (!cards) return;

    const ctx = gsap.context(() => {
      gsap.from(Array.from(cards), {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ paddingTop: "120px", paddingBottom: "120px" }}
    >
      <div className="mx-auto" style={{ maxWidth: "1280px", paddingLeft: "24px", paddingRight: "24px" }}>
        {/* Top area */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            {/* Section label */}
            <div className="flex items-center gap-2">
              <span
                className="inline-block size-2 rounded-full"
                style={{ backgroundColor: "#c9685f" }}
              />
              <span
                className="font-mono text-sm uppercase tracking-wide"
                style={{ fontSize: "14px" }}
              >
                Our Blog
              </span>
            </div>

            {/* Title */}
            <h2
              className="mt-4 font-serif"
              style={{ fontSize: "clamp(32px, 4vw, 56px)", lineHeight: 1.15 }}
            >
              Cloud Knowledge That Powers Smarter Decisions
            </h2>

            {/* Description */}
            <p
              className="mt-4 text-base"
              style={{ color: "#595959" }}
            >
              Stay updated with expert perspectives, practical tips, and the latest industry trends.
            </p>
          </div>

          {/* View all Blog button */}
          <div className="shrink-0">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#1a1a1a" }}
            >
              View all Blog
              <span
                className="inline-flex size-6 items-center justify-center rounded-full"
                style={{ backgroundColor: "#c9685f" }}
              >
                <ArrowUpRight className="size-3.5 text-white" />
              </span>
            </Link>
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div
          ref={cardsRef}
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}

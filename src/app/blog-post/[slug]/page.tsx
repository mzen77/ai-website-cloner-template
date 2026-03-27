import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { FooterSection } from "@/components/FooterSection";
import { blogPosts } from "@/lib/blog-data";
import type { BlogPost } from "@/lib/blog-data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  const title = post ? `${post.title} - Cloudify Blog` : "Blog Post - Cloudify";

  return {
    title,
    description:
      "Designing with purpose: how thoughtful UI/UX shapes better experiences. Expert insights from Cloudify.",
    openGraph: {
      title,
      description:
        "Designing with purpose: how thoughtful UI/UX shapes better experiences.",
      images: ["/seo/og-image.webp"],
      type: "article",
    },
  };
}

function SocialIconLink({
  href,
  label,
  icon,
  hoverIcon,
}: {
  href: string;
  label: string;
  icon: string;
  hoverIcon: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group/icon flex size-[48px] items-center justify-center rounded-full border border-black/10 transition-colors hover:border-accent hover:bg-accent"
    >
      <Image
        src={icon}
        alt=""
        width={20}
        height={20}
        className="block group-hover/icon:hidden"
        aria-hidden="true"
      />
      <Image
        src={hoverIcon}
        alt=""
        width={20}
        height={20}
        className="hidden group-hover/icon:block"
        aria-hidden="true"
      />
    </a>
  );
}

function ArticleContent({ post }: { post: BlogPost }) {
  return (
    <>
      {/* Title Box - centered layout */}
      <div className="flex flex-col items-center gap-[16px]">
        {/* Author row */}
        <div className="flex items-center gap-[8px]">
          <div className="size-[40px] overflow-hidden rounded-full">
            <Image
              src="/images/author-image-7.webp"
              alt="Mason Carter"
              width={40}
              height={40}
              className="size-full object-cover"
            />
          </div>
          <span className="font-mono text-[16px] uppercase text-black">
            Mason Carter
          </span>
        </div>

        {/* Category + Date row */}
        <div className="flex items-center gap-[16px]">
          <span className="font-mono text-[16px] uppercase text-black">
            {"{ "}
            {post.category}
            {" }"}
          </span>
          <span className="font-mono text-[16px] uppercase text-foreground-muted">
            December 30, 2025
          </span>
        </div>

        {/* Title */}
        <h1
          className="text-center font-serif text-[72px] leading-[79.2px] text-black max-lg:text-[48px] max-lg:leading-[52.8px] max-md:text-[32px] max-md:leading-[38px]"
          style={{ letterSpacing: "-0.544px" }}
        >
          {post.title}
        </h1>
      </div>

      {/* Featured Image */}
      <div className="mt-[48px]">
        <Image
          src="/images/blog-details-image-1.webp"
          alt={post.title}
          width={1280}
          height={600}
          className="w-full rounded-[16px] object-cover"
          priority
        />
      </div>

      {/* Article Body */}
      <div
        className="mx-auto mt-[64px]"
        style={{ maxWidth: 733 }}
      >
        {/* Rich text content */}
        <div className="flex flex-col gap-[20px]">
          <p className="font-mono text-[16px] uppercase leading-[1.6] text-foreground-muted">
            In today&apos;s digital world, users expect more than just visually
            pleasing interfaces&mdash;they want seamless, intuitive, and
            meaningful experiences. Design is no longer about decoration;
            it&apos;s about problem-solving at the intersection of aesthetics and
            functionality.
          </p>

          {/* Section heading */}
          <h2 className="mt-[16px] font-serif text-[32px] leading-[1.2] text-black">
            Designing with Purpose How Thoughtful UI/UX Shapes Better Experiences
          </h2>

          <p className="font-mono text-[16px] uppercase leading-[1.6] text-foreground-muted">
            Great design begins with empathy. Before any layout or color choice,
            understanding the user&apos;s needs, motivations, and frustrations is
            essential. This foundation allows designers to make informed decisions
            that serve real people, not assumptions.
          </p>

          <p className="font-mono text-[16px] uppercase leading-[1.6] text-foreground-muted">
            Visual design plays a crucial role as well. Effective typography,
            balanced spacing, and accessible color choices ensure readability and
            improve aesthetic appeal. When combined with a strong user experience
            framework, the result is a product that feels cohesive and trustworthy.
          </p>
        </div>

        {/* Blockquote */}
        <blockquote
          className="my-[40px] border-l-[3px] border-accent py-2 pl-[24px]"
        >
          <p className="font-mono text-[16px] text-black">
            &ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;
          </p>
        </blockquote>

        <p className="font-mono text-[16px] uppercase leading-[1.6] text-foreground-muted">
          The most successful digital products are those that evolve. Through
          continuous testing, user feedback, and iteration, designers can refine
          the experience and keep it relevant. Data-driven improvements lead to
          better retention, engagement, and satisfaction.
        </p>

        {/* Common Image */}
        <div className="my-[40px]">
          <Image
            src="/images/blog-common-image.webp"
            alt="Design process illustration"
            width={733}
            height={450}
            className="w-full rounded-[16px] object-cover"
          />
        </div>

        {/* Second section */}
        <h2 className="mb-[20px] font-serif text-[32px] leading-[1.2] text-black">
          How Ui Ux Design Enhances Creativity.
        </h2>

        {/* Numbered sub-items */}
        <h3 className="mb-[12px] mt-[24px] font-mono text-[24px] text-black">
          1.  Prototyping
        </h3>
        <p className="font-mono text-[16px] uppercase leading-[1.6] text-foreground-muted">
          Prototyping is a crucial step in the design process that allows ideas to
          come to life before development begins. It helps teams visualize the
          flow, test interactions, and identify potential issues early on, saving
          time and resources in the long run.
        </p>

        <h3 className="mb-[12px] mt-[24px] font-mono text-[24px] text-black">
          2.  Creative Boundaries
        </h3>
        <p className="font-mono text-[16px] uppercase leading-[1.6] text-foreground-muted">
          Creative boundaries are not limitations&mdash;they are frameworks that
          help ideas grow with more clarity and purpose. When designers set
          meaningful boundaries, it allows them to focus on what truly matters and
          push innovation within defined constraints.
        </p>

        {/* Social Share */}
        <div className="mt-[48px] flex items-center gap-[16px]">
          <span className="font-serif text-[24px] text-black">
            Share  this  story
          </span>
          <SocialIconLink
            href="https://www.facebook.com/"
            label="Share on Facebook"
            icon="/images/social-icon-1.svg"
            hoverIcon="/images/social-icon-hover-1.svg"
          />
          <SocialIconLink
            href="https://x.com/"
            label="Share on X"
            icon="/images/social-icon-2.svg"
            hoverIcon="/images/social-icon-hover-2.svg"
          />
          <SocialIconLink
            href="https://www.instagram.com/"
            label="Follow on Instagram"
            icon="/images/social-icon-3.svg"
            hoverIcon="/images/social-icon-hover-3.svg"
          />
          <SocialIconLink
            href="https://dribbble.com/"
            label="Follow on Dribbble"
            icon="/images/social-icon-4.svg"
            hoverIcon="/images/social-icon-hover-4.svg"
          />
        </div>

        {/* Back to Blog button */}
        <div className="mt-[32px]">
          <Link
            href="/blog"
            className="primary-button"
          >
            <span>Back to Blog</span>
            <span className="icon-box">
              <Image
                src="/images/button-arrow.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main>
        <Navbar />
        <section
          className="flex min-h-[60vh] items-center justify-center"
          style={{ paddingTop: "200px" }}
        >
          <div className="text-center">
            <h1 className="font-serif text-4xl">Post not found</h1>
            <Link
              href="/blog"
              className="mt-6 inline-block font-mono text-sm uppercase text-accent underline"
            >
              Back to Blog
            </Link>
          </div>
        </section>
        <FooterSection />
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <section className="pt-[200px] pb-[112px] max-md:pt-[140px] max-md:pb-[64px]">
        <div className="mx-auto max-w-[1310px] px-[15px]">
          <ArticleContent post={post} />
        </div>
      </section>
      <FooterSection />
    </main>
  );
}

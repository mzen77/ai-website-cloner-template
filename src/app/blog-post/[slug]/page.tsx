import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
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

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-10 items-center justify-center rounded-full border border-[#e6e6e6] transition-colors hover:border-[#c9685f] hover:bg-[#c9685f] hover:text-white"
    >
      {children}
    </a>
  );
}

function ArticleContent({ post }: { post: BlogPost }) {
  return (
    <>
      {/* Post Header */}
      <section
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: "url(/images/hero-bg.webp)",
          paddingTop: "160px",
          paddingBottom: "60px",
        }}
      >
        <div className="mx-auto max-w-[800px] px-6">
          {/* Author info row */}
          <div className="flex items-center gap-4">
            <Image
              src="/images/author-image-7.webp"
              alt="Mason Carter"
              width={48}
              height={48}
              className="size-12 rounded-full object-cover"
            />
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-white">Mason Carter</span>
              <span className="size-1 rounded-full bg-white/40" />
              <span
                className="inline-block rounded-full border border-white/40 px-3 py-1 font-mono text-xs uppercase tracking-wide text-white"
              >
                {post.category}
              </span>
              <span className="size-1 rounded-full bg-white/40" />
              <span className="font-mono text-sm text-white/70">December 30, 2025</span>
            </div>
          </div>

          {/* Post title */}
          <h1
            className="mt-8 font-serif text-white"
            style={{
              fontSize: "clamp(32px, 5vw, 56px)",
              lineHeight: 1.1,
            }}
          >
            {post.title}
          </h1>
        </div>
      </section>

      {/* Featured Image */}
      <div className="mx-auto max-w-[800px] px-6" style={{ marginTop: "-20px" }}>
        <Image
          src="/images/blog-details-image-1.webp"
          alt={post.title}
          width={1200}
          height={600}
          className="w-full rounded-[16px] object-cover"
          priority
        />
      </div>

      {/* Article Body */}
      <article className="mx-auto max-w-[800px] px-6" style={{ paddingTop: "60px", paddingBottom: "60px" }}>
        {/* Main heading */}
        <h2
          className="font-serif"
          style={{ fontSize: "36px", lineHeight: 1.2, marginBottom: "24px" }}
        >
          Designing with Purpose How Thoughtful UI/UX Shapes Better Experiences
        </h2>

        {/* Intro paragraphs */}
        <p
          className="font-mono text-base leading-relaxed"
          style={{ color: "#595959", marginBottom: "20px" }}
        >
          In a world where digital interactions define so much of our daily lives, design
          has evolved from being a visual afterthought to a fundamental pillar of user
          experience. UI/UX design is no longer just about making things &quot;look good&quot; &mdash;
          it&apos;s about creating seamless, intuitive, and meaningful experiences that
          resonate with real people. The best digital products don&apos;t just function; they
          feel natural, almost invisible in their simplicity.
        </p>
        <p
          className="font-mono text-base leading-relaxed"
          style={{ color: "#595959", marginBottom: "20px" }}
        >
          Purposeful design starts with empathy. Before a single wireframe is drawn, the
          most impactful design teams spend time understanding who their users are, what
          challenges they face, and what goals they&apos;re trying to achieve. This
          research-first approach ensures that every layout decision, color choice, and
          micro-interaction serves a real need &mdash; not just an aesthetic preference.
        </p>
        <p
          className="font-mono text-base leading-relaxed"
          style={{ color: "#595959", marginBottom: "40px" }}
        >
          When design is grounded in user needs, it becomes a powerful tool for building
          trust. A well-designed onboarding flow can turn a confused first-time user into
          a loyal customer. A thoughtfully structured navigation system can reduce
          frustration and increase engagement. These seemingly small details compound into
          experiences that users remember &mdash; and return to.
        </p>

        {/* Block quote */}
        <blockquote
          className="relative my-10 border-l-4 py-4 pl-8 font-serif italic"
          style={{
            borderColor: "#c9685f",
            fontSize: "28px",
            lineHeight: 1.3,
          }}
        >
          &ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;
        </blockquote>

        {/* Secondary image */}
        <div style={{ marginTop: "40px", marginBottom: "40px" }}>
          <Image
            src="/images/blog-common-image.webp"
            alt="Design process illustration"
            width={800}
            height={450}
            className="w-full rounded-[16px] object-cover"
          />
        </div>

        {/* Subheading: How UI UX Design Enhances Creativity */}
        <h2
          className="font-serif"
          style={{ fontSize: "36px", lineHeight: 1.2, marginBottom: "24px" }}
        >
          How Ui Ux Design Enhances Creativity
        </h2>

        <p
          className="font-mono text-base leading-relaxed"
          style={{ color: "#595959", marginBottom: "20px" }}
        >
          Creativity thrives within constraints, and UI/UX design provides the perfect
          framework for channeling creative energy into solutions that actually work. By
          defining user flows, information architecture, and interaction patterns, design
          creates a structured canvas where innovation can flourish without losing sight
          of usability.
        </p>

        {/* Prototyping subsection */}
        <h3
          className="font-serif"
          style={{ fontSize: "28px", lineHeight: 1.2, marginTop: "32px", marginBottom: "16px" }}
        >
          Prototyping
        </h3>
        <p
          className="font-mono text-base leading-relaxed"
          style={{ color: "#595959", marginBottom: "20px" }}
        >
          Prototyping is where ideas take their first breath. Rapid prototyping allows
          designers to test concepts early and often, reducing the risk of costly
          mistakes down the line. Whether it&apos;s a low-fidelity wireframe or a
          high-fidelity interactive mockup, prototypes bridge the gap between vision and
          reality &mdash; giving stakeholders something tangible to react to and refine.
        </p>

        {/* Creative Boundaries subsection */}
        <h3
          className="font-serif"
          style={{ fontSize: "28px", lineHeight: 1.2, marginTop: "32px", marginBottom: "16px" }}
        >
          Creative Boundaries
        </h3>
        <p
          className="font-mono text-base leading-relaxed"
          style={{ color: "#595959", marginBottom: "20px" }}
        >
          The best creative work often happens within boundaries. Design systems,
          component libraries, and brand guidelines aren&apos;t limitations &mdash; they&apos;re
          launching pads. By establishing consistent patterns and reusable elements,
          teams can spend less time reinventing the wheel and more time pushing creative
          boundaries where it truly matters: in the user experience itself.
        </p>

        {/* Social share + back to blog */}
        <div
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
          style={{ marginTop: "60px", paddingTop: "32px", borderTop: "1px solid #e6e6e6" }}
        >
          {/* Social icons */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm uppercase tracking-wide" style={{ color: "#595959" }}>
              Share:
            </span>
            <SocialIcon href="https://facebook.com" label="Share on Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://twitter.com" label="Share on Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://instagram.com" label="Follow on Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C16.67.014 16.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://dribbble.com" label="Follow on Dribbble">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.81zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702C16.86 2.61 14.545 1.62 12 1.62c-.8 0-1.632.11-2.4.33v.102zm10.14 3.148c-.21.29-1.9 2.47-5.682 3.99.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.36-6.34z" />
              </svg>
            </SocialIcon>
          </div>

          {/* Back to Blog button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm font-medium uppercase tracking-wide transition-opacity hover:opacity-80"
            style={{
              backgroundColor: "#1a1a1a",
              color: "#ffffff",
            }}
          >
            <ArrowLeft className="size-4" />
            Back to Blog
          </Link>
        </div>
      </article>

      <CTASection />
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
          style={{ paddingTop: "160px" }}
        >
          <div className="text-center">
            <h1 className="font-serif text-4xl">Post not found</h1>
            <Link
              href="/blog"
              className="mt-6 inline-block font-mono text-sm uppercase text-[#c9685f] underline"
            >
              Back to Blog
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <ArticleContent post={post} />
      <Footer />
    </main>
  );
}

export interface Project {
  slug: string;
  title: string;
  tags: string[];
  /** Combined tag display text as shown on the site */
  tagDisplay: string;
  image: string;
}

export const projects: Project[] = [
  {
    slug: "toward-smarter-business-decisions",
    title: "Toward Smarter Business Decisions",
    tags: ["SEO Marketing", "Social Media"],
    tagDisplay: "SEO Marketing & Social Media Marketing",
    image: "/images/project-image-1.webp",
  },
  {
    slug: "consulting-solutions-for-real-growth",
    title: "Consulting Solutions for Real Growth",
    tags: ["Advertisement", "SEO"],
    tagDisplay: "Advertisement & SEO",
    image: "/images/portfolio-image-2.webp",
  },
  {
    slug: "where-challenges-become-opportunities",
    title: "Where Challenges Become Opportunities",
    tags: ["Email Marketing"],
    tagDisplay: "Email Marketing",
    image: "/images/project-image-3.webp",
  },
  {
    slug: "transforming-challenges-into-opportunities",
    title: "Transforming Challenges Into Opportunities",
    tags: ["Packaging", "Social Media"],
    tagDisplay: "Packaging & Social Media",
    image: "/images/portfolio-image-4.webp",
  },
  {
    slug: "building-customized-solutions",
    title: "Building Customized Solutions for Modern",
    tags: ["Customized-first"],
    tagDisplay: "Customized-first",
    image: "/images/project-image-1.webp",
  },
  {
    slug: "ongoing-support-growth",
    title: "Ongoing Support & Growth",
    tags: ["Multidisciplinary"],
    tagDisplay: "Multidisciplinary",
    image: "/images/portfolio-image-2.webp",
  },
  {
    slug: "custom-design-development",
    title: "Custom Design & Development",
    tags: ["Results-driven"],
    tagDisplay: "Results-driven",
    image: "/images/project-image-3.webp",
  },
  {
    slug: "scalable-future-ready",
    title: "Scalable and future-ready solutions",
    tags: ["Communication"],
    tagDisplay: "Communication",
    image: "/images/portfolio-image-4.webp",
  },
];

import type { Metadata } from "next";
import { ABOUT_DATA } from "@/data/about";
import { CONTACT_DATA } from "@/data/contact";
import { PROJECTS } from "@/data/projects";
import { GUIDES } from "@/data/guides";
import { LABS } from "@/data/labs";

export const SITE_URL = "https://dothp.vercel.app";
export const SITE_NAME = "Harsh Prajapati | Full-stack Developer Portfolio";
export const DEFAULT_DESCRIPTION =
  "Harsh Prajapati is a Full-stack web developer focused on fast, responsive, full-stack web applications with AI integrations. Explore projects, skills, and experience on this unique VS Code themed portfolio.";
export const OG_IMAGE = "/opengraph-image";

function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

const socialLinks = CONTACT_DATA.reduce<Record<string, string>>((acc, item) => {
  if (item.label === "github") acc.github = item.link;
  if (item.label === "linkedin") acc.linkedin = item.link;
  if (item.label === "email") acc.email = item.link.replace("mailto:", "");
  return acc;
}, {});

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  type = "website",
  image = OG_IMAGE,
  keywords = [],
}: {
  title: string;
  description?: string;
  path?: string;
  type?: "website" | "profile";
  image?: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = title === SITE_NAME ? title : `${title} | Harsh Prajapati`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    keywords: [
      "Harsh Prajapati",
      "Web Developer",
      "Frontend Developer",
      "Full-stack Developer",
      "React",
      "TypeScript",
      "Next.js",
      "Portfolio",
      "VS Code Theme",
      "DotHP",
      ...keywords,
    ],
    authors: [{ name: ABOUT_DATA.name }],
    robots: { index: true, follow: true },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        { url: absoluteUrl(image), width: 1200, height: 630, alt: fullTitle },
      ],
      ...(type === "profile"
        ? { profile: { firstName: "Harsh", lastName: "Prajapati" } }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: "@dothp-harshu",
      creator: "@dothp-harshu",
      title: fullTitle,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: ABOUT_DATA.name,
    jobTitle: "Web Developer",
    description: ABOUT_DATA.bio.join(" "),
    url: SITE_URL,
    image: absoluteUrl(ABOUT_DATA.heroImage),
    sameAs: [socialLinks.github, socialLinks.linkedin].filter(Boolean),
    email: socialLinks.email,
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "AI Integrations",
      "REST APIs",
    ],
    worksOn: PROJECTS.map((p) => p.name),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    author: { "@type": "Person", name: ABOUT_DATA.name },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: ABOUT_DATA.name,
    url: SITE_URL,
    logo: absoluteUrl("/images/dothp-logo.png"),
    sameAs: [socialLinks.github, socialLinks.linkedin].filter(Boolean),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: socialLinks.email,
    },
  };
}

export function breadcrumbSchema(
  pathname: string,
  segments: { name: string; href: string }[],
) {
  const items = [{ name: "Home", href: SITE_URL }, ...segments].map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.name,
    item: absoluteUrl(s.href),
  }));

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

export function projectSchema(project: (typeof PROJECTS)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    applicationCategory: "DeveloperApplication",
    description: project.description,
    url: `${SITE_URL}/projects/${project.projectId}`,
    image: absoluteUrl(project.banner),
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    ...(project.liveLink ? { sameAs: project.liveLink } : {}),
    ...(project.codeLink ? { codeRepository: project.codeLink } : {}),
    keywords: project.technologies.join(", "),
  };
}

export function guideSchema(guide: (typeof GUIDES)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.name,
    description: guide.summary,
    url: `${SITE_URL}/guides/${guide.guideId}`,
    author: { "@type": "Person", name: ABOUT_DATA.name },
    ...(guide.topics?.length ? { articleSection: guide.topics } : {}),
  };
}

export function labSchema(lab: (typeof LABS)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: lab.name,
    description: lab.description,
    url: `${SITE_URL}/labs/${lab.labId}`,
    version: lab.version,
    codeSampleType: lab.features,
  };
}

export { socialLinks, absoluteUrl };

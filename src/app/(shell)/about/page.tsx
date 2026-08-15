import type { Metadata } from "next";
import AboutTab from "@/tabs/AboutTab";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { ABOUT_DATA } from "@/data/about";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: `Learn about ${ABOUT_DATA.name}, a web developer building fast, responsive full-stack applications with a growing focus on AI features and integrations.`,
  path: "/about",
});

export default function AboutPage() {
  const schema = breadcrumbSchema("/about", [
    { name: "About", href: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AboutTab />
    </>
  );
}

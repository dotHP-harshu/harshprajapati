import type { Metadata } from "next";
import SkillsTab from "@/tabs/SkillsTab";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Skills",
  description:
    "The technical skills of Harsh Prajapati: JavaScript, TypeScript, React, Next.js, Node.js, Express.js, MongoDB, Tailwind CSS, GSAP, AI/LLM integrations and more.",
  path: "/skills",
});

export default function SkillsPage() {
  const schema = breadcrumbSchema("/skills", [
    { name: "Skills", href: "/skills" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SkillsTab />
    </>
  );
}

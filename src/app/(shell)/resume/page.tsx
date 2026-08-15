import type { Metadata } from "next";
import ResumeClient from "@/tabs/ResumeClient";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Resume",
  description:
    "View and download the resume of Harsh Prajapati, a web developer specializing in React, TypeScript, and full-stack web applications with AI integrations.",
  path: "/resume",
});

export default function ResumePage() {
  const schema = breadcrumbSchema("/resume", [
    { name: "Resume", href: "/resume" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ResumeClient />
    </>
  );
}

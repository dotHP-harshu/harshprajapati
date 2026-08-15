import type { Metadata } from "next";
import ContactTab from "@/tabs/ContactTab";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Harsh Prajapati for web development work, collaboration, or freelance projects via email, GitHub, LinkedIn, or the contact form.",
  path: "/contact",
});

export default function ContactPage() {
  const schema = breadcrumbSchema("/contact", [
    { name: "Contact", href: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ContactTab />
    </>
  );
}

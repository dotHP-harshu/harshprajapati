import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideTab from "@/tabs/GuideTab";
import { GUIDES } from "@/data/guides";
import { buildMetadata, breadcrumbSchema, guideSchema } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ guideId: guide.guideId }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ guideId: string }>;
}): Promise<Metadata> {
  const { guideId } = await params;
  const guide = GUIDES.find((g) => g.guideId === guideId);

  if (!guide) return {};

  const metadata = buildMetadata({
    title: `${guide.name} — Guide`,
    description: guide.summary,
    path: `/guides/${guide.guideId}`,
    keywords: guide.topics,
  });

  // Use the co-located opengraph-image.tsx route for a per-guide social card.
  delete metadata.openGraph?.images;
  delete metadata.twitter?.images;

  return metadata;
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ guideId: string }>;
}) {
  const { guideId } = await params;
  const guide = GUIDES.find((g) => g.guideId === guideId);

  if (!guide) {
    notFound();
  }

  const schemas = [
    breadcrumbSchema(`/guides/${guide.guideId}`, [
      { name: "Guides", href: "/" },
      { name: guide.name, href: `/guides/${guide.guideId}` },
    ]),
    guideSchema(guide),
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <GuideTab
        key={guide.guideId}
        guideId={guide.guideId}
        guideName={guide.name}
        url={guide.liveLink}
      />
    </>
  );
}

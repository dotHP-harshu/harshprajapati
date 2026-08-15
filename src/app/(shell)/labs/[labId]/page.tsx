import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LabTab from "@/tabs/LabTab";
import { LABS } from "@/data/labs";
import { buildMetadata, breadcrumbSchema, labSchema } from "@/lib/seo";

export function generateStaticParams() {
  return LABS.map((lab) => ({ labId: lab.labId }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ labId: string }>;
}): Promise<Metadata> {
  const { labId } = await params;
  const lab = LABS.find((l) => l.labId === labId);

  if (!lab) return {};

  return buildMetadata({
    title: `${lab.name} — Lab`,
    description: lab.description,
    path: `/labs/${lab.labId}`,
    keywords: lab.features,
  });
}

export default async function LabPage({
  params,
}: {
  params: Promise<{ labId: string }>;
}) {
  const { labId } = await params;
  const lab = LABS.find((l) => l.labId === labId);

  if (!lab) {
    notFound();
  }

  const schemas = [
    breadcrumbSchema(`/labs/${lab.labId}`, [
      { name: "Labs", href: "/" },
      { name: lab.name, href: `/labs/${lab.labId}` },
    ]),
    labSchema(lab),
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
      <LabTab
        key={lab.labId}
        labId={lab.labId}
        labName={lab.name}
        version={lab.version}
        description={lab.description}
        features={lab.features}
        status={lab.state}
        links={lab.links}
      />
    </>
  );
}

import { notFound } from "next/navigation";
import LabTab from "@/tabs/LabTab";
import { LABS } from "@/data/labs";

export function generateStaticParams() {
  return LABS.map((lab) => ({ labId: lab.labId }));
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

  return (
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
  );
}
import { notFound } from "next/navigation";
import GuideTab from "@/tabs/GuideTab";
import { GUIDES } from "@/data/guides";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ guideId: guide.guideId }));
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

  return (
    <GuideTab key={guide.guideId} guideId={guide.guideId} guideName={guide.name} url={guide.liveLink} />
  );
}
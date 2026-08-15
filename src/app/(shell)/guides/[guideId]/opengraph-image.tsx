import { ImageResponse } from "next/og";
import { GUIDES } from "@/data/guides";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateImageMetadata() {
  return GUIDES.map((guide) => ({
    id: guide.guideId,
    alt: guide.name,
    size,
    contentType,
  }));
}

export default async function GuideOpengraphImage({
  params,
}: {
  params: Promise<{ guideId: string }>;
}) {
  const { guideId } = await params;
  const guide = GUIDES.find((g) => g.guideId === guideId);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1e1e1e",
          color: "#d4d4d4",
          fontFamily: "monospace",
          padding: 60,
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#569cd6" }}>
          Harsh&nbsp;Prajapati
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{ display: "flex", fontSize: 36, color: "#6a9955" }}
          >
            guide.{"\u007b"}guideId{"\u007d"}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              color: "#dcdcaa",
              lineHeight: 1.1,
            }}
          >
            {guide?.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#9cdcfe",
              maxWidth: 1000,
            }}
          >
            {guide?.summary}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#6a9955" }}>
          dothp.vercel.app/guides/{guideId}
        </div>
      </div>
    ),
    { ...size },
  );
}
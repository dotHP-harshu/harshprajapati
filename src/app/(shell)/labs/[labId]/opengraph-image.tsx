import { ImageResponse } from "next/og";
import { LABS } from "@/data/labs";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateImageMetadata() {
  return LABS.map((lab) => ({
    id: lab.labId,
    alt: lab.name,
    size,
    contentType,
  }));
}

export default async function LabOpengraphImage({
  params,
}: {
  params: Promise<{ labId: string }>;
}) {
  const { labId } = await params;
  const lab = LABS.find((l) => l.labId === labId);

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
            lab.{"\u007b"}labId{"\u007d"} {lab?.version && `v${lab.version}`}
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
            {lab?.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#9cdcfe",
              maxWidth: 1000,
            }}
          >
            {lab?.description}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#6a9955" }}>
          dothp.vercel.app/labs/{labId}
        </div>
      </div>
    ),
    { ...size },
  );
}
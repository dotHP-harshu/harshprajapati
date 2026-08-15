import { ImageResponse } from "next/og";

export const alt = "Contact Harsh Prajapati | Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ContactOpengraphImage() {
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
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, color: "#dcdcaa" }}>
          Contact
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#9cdcfe" }}>
          Email &middot; GitHub &middot; LinkedIn &middot; Freelance &amp; collaboration
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#6a9955" }}>
          dothp.vercel.app/contact
        </div>
      </div>
    ),
    { ...size },
  );
}

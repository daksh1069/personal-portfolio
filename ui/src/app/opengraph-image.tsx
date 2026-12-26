import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 88,
          background: "#0a0a0b",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 92 }}>{site.name}</div>
        <div style={{ display: "flex", marginTop: 12, fontSize: 48, color: "#3987e5" }}>
          {site.role}
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 30, lineHeight: 1.4, color: "#a3a29b" }}>
          {site.tagline}
        </div>
      </div>
    ),
    size,
  );
}

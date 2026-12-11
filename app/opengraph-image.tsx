import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const dynamic = "force-static";
export const alt = `${profile.name} · ${profile.role}`;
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
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #07090d 0%, #0d1117 60%, #131a23 100%)",
          color: "#e6edf3",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#7ee787" }}>~/sushanth.dev</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ fontSize: 34, color: "#79c0ff", marginTop: 16 }}>{profile.role}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#8b98a8" }}>React · Next.js · TypeScript · AI products</div>
      </div>
    ),
    size,
  );
}

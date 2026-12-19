import { ImageResponse } from "next/og";

export const alt = "Alibek — Software Engineer & Creative Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#151412", color: "#ede8df", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        <div style={{ fontSize: 28, letterSpacing: 10, color: "#a8a196" }}>SOFTWARE ENGINEER</div>
        <div style={{ fontSize: 210, fontWeight: 700, letterSpacing: -10, lineHeight: 1 }}>ALIBEK</div>
        <div style={{ fontSize: 34, color: "#a8a196" }}>Building digital experiences with code & creativity.</div>
      </div>
    ),
    size,
  );
}

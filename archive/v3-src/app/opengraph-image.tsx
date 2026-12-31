import { ImageResponse } from "next/og";
import { patternSvg } from "@/lib/girih";

export const alt = "Alibek — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const pattern = `data:image/svg+xml;base64,${Buffer.from(patternSvg(520, 630, 44)).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0c1311", color: "#eceee8", display: "flex" }}>
        <div style={{ width: 680, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 64 }}>
          <div style={{ fontSize: 180, letterSpacing: -9, lineHeight: 1 }}>Alibek</div>
          <div style={{ fontSize: 40, color: "#a3afa8", marginTop: 16 }}>Software Engineer</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img only */}
        <img src={pattern} width={520} height={630} alt="" />
      </div>
    ),
    size,
  );
}

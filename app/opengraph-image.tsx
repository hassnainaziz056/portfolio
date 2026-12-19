import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/constants/data";

export const runtime = "nodejs";
export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c1010",
          backgroundImage:
            "radial-gradient(ellipse at 80% 20%, #263b29, #0c1010)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 12,
            color: "#B7EDA8",
            textTransform: "uppercase",
          }}
        >
          Hello, I&apos;m
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 96,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: -2,
          }}
        >
          {SITE_CONFIG.name}
        </div>
        <div style={{ marginTop: 24, fontSize: 32, color: "#9FAEA6" }}>
          {SITE_CONFIG.role}
        </div>
      </div>
    ),
    size
  );
}

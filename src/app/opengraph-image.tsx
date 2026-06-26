import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Streamline — AI Data Automation Platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          backgroundColor: "#172B36",
          backgroundImage:
            "radial-gradient(circle at 80% 50%, rgba(255,200,1,0.25), transparent 55%)",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontFamily: "monospace",
            color: "#FFC801",
            letterSpacing: "0.05em",
            marginBottom: 24,
          }}
        >
          STREAMLINE
        </div>
        <div
          style={{
            fontSize: 64,
            fontFamily: "monospace",
            fontWeight: 700,
            color: "#F1F6F4",
            lineHeight: 1.1,
            maxWidth: 880,
          }}
        >
          Data automation that runs itself.
        </div>
        <div
          style={{
            fontSize: 26,
            fontFamily: "sans-serif",
            color: "rgba(241,246,244,0.65)",
            marginTop: 28,
            maxWidth: 760,
          }}
        >
          Connect any source, automate every transformation, ship clean data on autopilot.
        </div>
      </div>
    ),
    { ...size }
  );
}

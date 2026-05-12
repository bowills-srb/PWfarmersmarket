import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Point Washington Farmers Market";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background: "linear-gradient(135deg, #f5f0e8 0%, #e8f0e4 100%)",
          padding: "60px",
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: "#6b7280",
            marginBottom: 16,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Santa Rosa Beach, FL
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#1c1008",
            textAlign: "center",
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          Point Washington
          <br />
          Farmers Market
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#c2612a",
            fontWeight: 500,
          }}
        >
          Every Saturday · 8am – 12pm
        </div>
      </div>
    ),
    { ...size }
  );
}

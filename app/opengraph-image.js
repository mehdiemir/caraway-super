import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          color: "#0b0f1a",
          padding: "80px",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "16px",
            border: "2px solid #e10600",
            color: "#e10600",
            padding: "10px 18px",
            borderRadius: "0px",
            fontSize: "28px",
            fontWeight: 700,
            width: "fit-content",
          }}
        >
          CARAWAY · Cash for Cars Brisbane
        </div>
        <div style={{ fontSize: "72px", fontWeight: 800, marginTop: "28px" }}>
          Same‑Day Removal
        </div>
        <div style={{ fontSize: "48px", fontWeight: 600, marginTop: "8px" }}>
          Instant Offer Available
        </div>
        <div style={{ fontSize: "28px", marginTop: "24px", color: "#4b5563" }}>
          Free towing across Brisbane & surrounds
        </div>
      </div>
    ),
    size
  );
}

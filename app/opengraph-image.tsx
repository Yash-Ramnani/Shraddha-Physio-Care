import { ImageResponse } from "next/og";
import { clinic } from "./site-data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          padding: "76px",
          background: "#fff8fc",
          color: "#092f60",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "12px",
            height: "450px",
            marginRight: "54px",
            borderRadius: "8px",
            background: "#b80f5e",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ color: "#b80f5e", fontSize: "24px", letterSpacing: "5px" }}>
            PHYSIOTHERAPY &amp; REHABILITATION
          </span>
          <h1 style={{ maxWidth: "900px", margin: "35px 0 20px", fontSize: "64px", lineHeight: 1.12 }}>
            {clinic.name}
          </h1>
          <p style={{ margin: 0, color: "#40546c", fontSize: "32px" }}>
            Kheralu, Gujarat · Move Better, Live Healthier
          </p>
        </div>
      </div>
    ),
    size,
  );
}

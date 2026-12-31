import { ImageResponse } from "next/og";

export const alt = "Alireza Chizari · Developer Hub";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 82,
        color: "#f7f3ff",
        background:
          "radial-gradient(circle at 85% 20%, #5b2ab2, #111024 58%, #090912)",
      }}
    >
      <div style={{ display: "flex", fontSize: 33, color: "#cf9aff" }}>
        {"</> Developer Hub"}
      </div>
      <div style={{ display: "flex", fontSize: 90, fontWeight: 800 }}>
        Alireza Chizari
      </div>
      <div style={{ display: "flex", fontSize: 34, color: "#ddd2ef" }}>
        Full-stack developer
      </div>
    </div>,
    size,
  );
}

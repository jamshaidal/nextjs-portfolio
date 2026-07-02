import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Acrosshub by Jsites cinematic developer portfolio";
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
          alignItems: "center",
          background:
            "radial-gradient(circle at 20% 20%, rgba(34,211,238,0.35), transparent 28%), radial-gradient(circle at 80% 35%, rgba(168,85,247,0.35), transparent 30%), linear-gradient(135deg, #020617 0%, #030712 52%, #12071f 100%)",
          color: "#f8fafc",
          display: "flex",
          flexDirection: "column",
          fontFamily: "Arial",
          height: "100%",
          justifyContent: "center",
          padding: 72,
          width: "100%",
        }}
      >
        <div
          style={{
            border: "1px solid rgba(34,211,238,0.32)",
            borderRadius: 24,
            display: "flex",
            flexDirection: "column",
            padding: 56,
            width: "100%",
          }}
        >
          <div style={{ color: "#67e8f9", fontSize: 28, letterSpacing: 8 }}>
            ACROSSHUB / JSITES
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, marginTop: 28 }}>
            Muhammad Jamshaid Ali
          </div>
          <div style={{ color: "#cbd5e1", fontSize: 34, lineHeight: 1.35, marginTop: 28 }}>
            Full Stack Developer - AI Engineer - Software Engineer - UI/UX Developer
          </div>
        </div>
      </div>
    ),
    size,
  );
}

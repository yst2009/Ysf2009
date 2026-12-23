import { ImageResponse } from "next/og";

export const alt = "Youssef Mohamad — Backend Engineer, AI Automation, Founder of Botify-Agents";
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
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #090A0F 0%, #111827 60%, #064e3b 100%)",
          color: "#F4F4F5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, color: "#6ee7b7", fontWeight: 700, marginBottom: 20, letterSpacing: 2 }}>
          PORTFOLIO
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>
          YOUSSEF MOHAMAD
        </div>
        <div style={{ fontSize: 38, marginTop: 24, color: "#a1a1aa" }}>
          Backend Engineer · PostgreSQL · Laravel · AI Automation
        </div>
        <div style={{ fontSize: 30, marginTop: 32, color: "#6ee7b7" }}>
          Founder, Botify-Agents
        </div>
      </div>
    ),
    size
  );
}

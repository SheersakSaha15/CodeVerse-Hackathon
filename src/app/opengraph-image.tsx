import { ImageResponse } from "next/og";

export const alt =
  "N.O.V.A (Neural Orchestration and Virtual Assistant) — Your Desktop. Your AI. Your Control.";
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
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#07090f",
          backgroundImage:
            "radial-gradient(circle at 25% 15%, rgba(56,189,248,0.18), transparent 55%), radial-gradient(circle at 80% 80%, rgba(220,38,38,0.14), transparent 50%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "26px",
            letterSpacing: "0.2em",
            fontWeight: 700,
            color: "#38bdf8",
          }}
        >
          <span>N.O.V.A</span>
          <span style={{ color: "#475569" }}>•</span>
          <span style={{ fontSize: "18px", letterSpacing: "0.06em", color: "#94a3b8" }}>
            NEURAL ORCHESTRATION AND VIRTUAL ASSISTANT
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div style={{ fontSize: "64px", fontWeight: 800, lineHeight: 1.1 }}>
            Your Desktop. Your AI. Your Control.
          </div>
          <div style={{ fontSize: "26px", lineHeight: 1.45, color: "#cbd5e1" }}>
            Local-first AI intelligence with Ollama, voice runtime, and Windows desktop perception.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "18px",
            color: "#94a3b8",
          }}
        >
          <span>Electron + React + TypeScript</span>
          <span>•</span>
          <span>Ollama (qwen3.5:4b)</span>
          <span>•</span>
          <span>Windows OCR &amp; UI Automation</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

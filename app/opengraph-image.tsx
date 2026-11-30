import { ImageResponse } from "next/og"

export const alt = "Suyash Singh — Full-Stack Developer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAF9F6",
          color: "#1B1F27",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700, letterSpacing: 4 }}>
            SUYASH SINGH<span style={{ color: "#1F63BD" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#6C727F" }}>PORTFOLIO / 2026</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 650, letterSpacing: -6, lineHeight: 1 }}>Full-stack,</div>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 650, letterSpacing: -6, lineHeight: 1.1 }}>thoughtfully built.</div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 30, color: "#6C727F" }}>
            Next.js · React · TypeScript · AI-assisted tools
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#6C727F" }}>singhsuyash.vercel.app</div>
      </div>
    ),
    size,
  )
}

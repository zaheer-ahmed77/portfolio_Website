import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/content";

export const alt = `${PROFILE.name} — ${PROFILE.title}`;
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
          backgroundColor: "#f4f1ea",
          color: "#16130f",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span>Portfolio — Index</span>
          <span style={{ color: "#b93400" }}>www.zaheer.tech</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 118,
              fontWeight: 900,
              lineHeight: 0.95,
              textTransform: "uppercase",
              letterSpacing: -2,
            }}
          >
            Zaheer
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 118,
              fontWeight: 900,
              lineHeight: 0.95,
              textTransform: "uppercase",
              letterSpacing: -2,
              color: "#b93400",
            }}
          >
            Ahmed*
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 34, lineHeight: 1.35, maxWidth: 900 }}>
            {`${PROFILE.title} — scalable web platforms, multi-model AI agents, and explainable deep learning systems.`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "3px solid #16130f",
            paddingTop: 22,
            fontSize: 24,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <span>{PROFILE.location}</span>
          <span>Next.js · React · Node.js · AI / ML</span>
        </div>
      </div>
    ),
    size
  );
}

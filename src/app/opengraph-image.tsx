import { ImageResponse } from "next/og";
import { profile } from "@/lib/resume";

export const alt = `${profile.name} — ${profile.designation}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 80px",
          background: "#0B0D10",
          color: "#F4F4F5",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <p
            style={{
              margin: 0,
              fontSize: 20,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#BEF264",
            }}
          >
            Engineering · AI · Endurance
          </p>
          <h1
            style={{
              margin: 0,
              fontSize: 58,
              fontWeight: 650,
              lineHeight: 1.05,
              maxWidth: 920,
              letterSpacing: "-0.03em",
            }}
          >
            {profile.headline}
          </h1>
          <p style={{ margin: 0, fontSize: 26, color: "#A1A1AA" }}>
            {profile.name} · {profile.title}
          </p>
        </div>
        <p style={{ margin: 0, fontSize: 22, color: "#A1A1AA" }}>
          Kenyt.AI · Hyderabad · Strava-synced running journal
        </p>
      </div>
    ),
    { ...size },
  );
}

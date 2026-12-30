import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — Full Stack Developer for Business Systems`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0D12",
          color: "#F2EEE6",
          padding: "72px 84px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(242,238,230,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 22,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#C8A46A",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 9999,
                backgroundColor: "#C8A46A",
              }}
            />
            <span>{profile.name}</span>
          </div>
          <div style={{ display: "flex", fontSize: 18, color: "#9FA6B3" }}>
            {profile.shortLocation}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              fontWeight: 500,
              maxWidth: "960px",
            }}
          >
            I build the systems businesses run on.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              lineHeight: 1.4,
              color: "#9FA6B3",
              maxWidth: "820px",
            }}
          >
            Websites, ERPs, CRMs & automation · React · Next.js · Tailwind CSS · MongoDB
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(242,238,230,0.12)",
            paddingTop: "28px",
            fontSize: 18,
            color: "#9FA6B3",
          }}
        >
          <div style={{ display: "flex" }}>
            {`${profile.roleLine} · ${profile.company}`}
          </div>
          <div style={{ display: "flex", color: "#C8A46A" }}>
            shariqshahportfolio.netlify.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

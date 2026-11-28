import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, software developer in Nairobi`;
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
          padding: 72,
          background: "#120b2e",
          color: "#fff5e9",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <path d="M7 25V7l18 18V7" fill="none" stroke="#fff5e9" strokeWidth="2" />
            <circle cx="7" cy="25" r="3.2" fill="#fff5e9" />
            <circle cx="7" cy="7" r="3.2" fill="#fff5e9" />
            <circle cx="25" cy="25" r="3.2" fill="#fff5e9" />
            <circle cx="25" cy="7" r="4" fill="#ccff4d" />
          </svg>
          <div style={{ fontSize: 34 }}>{profile.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, lineHeight: 1.05, letterSpacing: -3 }}>
          <div>I build what you see.</div>
          <div style={{ display: "flex", gap: 22 }}>
            Then I look <span style={{ color: "#ccff4d" }}>underneath.</span>
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#c3badf" }}>Software developer · Nairobi, Kenya</div>
      </div>
    ),
    size,
  );
}

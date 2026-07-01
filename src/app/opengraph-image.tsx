import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "out of site — Freelance Web Developer, Portland OR";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadFont(file: string) {
  return fetch(new URL(`../assets/fonts/${file}`, import.meta.url)).then(r => r.arrayBuffer());
}

export default async function Image() {
  const [bold, black] = await Promise.all([
    loadFont("RedHatDisplay-Bold.ttf"),
    loadFont("RedHatDisplay-Black.ttf")
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "72px 80px",
        background: "#eee0cc"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <svg width="40" height="40" viewBox="0 0 40 40">
          <ellipse
            cx="20"
            cy="20"
            rx="16"
            ry="7.5"
            stroke="#ba6a4c"
            strokeWidth="1.5"
            fill="none"
            opacity="0.7"
            transform="rotate(-18 20 20)"
          />
          <circle cx="20" cy="20" r="8" fill="#607456" />
          <circle cx="4.8" cy="25" r="3.6" fill="#ba6a4c" />
        </svg>
        <span
          style={{
            fontFamily: "RedHat",
            fontWeight: 900,
            fontSize: "26px",
            letterSpacing: "-0.02em",
            color: "#607456"
          }}
        >
          out of site
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0px" }}>
        <span
          style={{
            fontFamily: "RedHat",
            fontSize: "80px",
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "#607456"
          }}
        >
          I stay out of sight.
        </span>
        <span
          style={{
            fontFamily: "RedHat",
            fontSize: "80px",
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "#ba6a4c"
          }}
        >
          Your website doesn&rsquo;t.
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          fontFamily: "RedHat",
          fontSize: "22px",
          fontWeight: 700,
          color: "#607456",
          opacity: 0.7
        }}
      >
        <span>Freelance Web Developer</span>
        <span style={{ color: "#ba6a4c" }}>·</span>
        <span>Portland, OR</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "RedHat", data: bold, weight: 700 },
        { name: "RedHat", data: black, weight: 900 }
      ]
    }
  );
}

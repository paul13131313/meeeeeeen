import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "meeeeeeen - 世界の麺が止まらない";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, #1a0a0a 0%, #0d0a05 50%, #1a0a0a 100%)",
          position: "relative",
        }}
      >
        {/* Subtle decorative glow */}
        <div
          style={{
            position: "absolute",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 70%)",
            top: 80,
            left: 100,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(192,57,43,0.06) 0%, transparent 70%)",
            bottom: 80,
            right: 150,
            display: "flex",
          }}
        />

        {/* Logo text */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 0,
          }}
        >
          <span
            style={{
              fontSize: 72,
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              color: "#f5e6c8",
              letterSpacing: "-2px",
            }}
          >
            m
          </span>
          <span
            style={{
              fontSize: 72,
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              color: "#f5e6c8",
              letterSpacing: "-1px",
            }}
          >
            eeeeeee
          </span>
          <span
            style={{
              fontSize: 72,
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              color: "#f5e6c8",
              letterSpacing: "-2px",
            }}
          >
            n
          </span>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            color: "#a08960",
            marginTop: 24,
            fontFamily: "Georgia, serif",
            letterSpacing: "4px",
            display: "flex",
          }}
        >
          世界の麺が止まらない
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 18,
            color: "rgba(245,230,200,0.35)",
            marginTop: 16,
            fontFamily: "Georgia, serif",
            letterSpacing: "2px",
            display: "flex",
          }}
        >
          🍜 ramen · pasta · pho · udon · soba 🍜
        </div>
      </div>
    ),
    { ...size }
  );
}

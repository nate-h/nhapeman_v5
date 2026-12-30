import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Nathanial Hapeman - Senior Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const publicDir = path.join(process.cwd(), "public", "logos");
  const [spaceBgBuf, logoBuf] = await Promise.all([
    readFile(path.join(publicDir, "space-bg.png")),
    readFile(path.join(publicDir, "logo.png")),
  ]);

  const spaceBgSrc = `data:image/png;base64,${spaceBgBuf.toString("base64")}`;
  const logoSrc = `data:image/png;base64,${logoBuf.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#020617",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Seamless tiled space nebula background */}
      <img
        src={spaceBgSrc}
        alt=""
        width={794}
        height={794}
        style={{
          position: "absolute",
          top: -82,
          left: 0,
          width: 794,
          height: 794,
        }}
      />
      <img
        src={spaceBgSrc}
        alt=""
        width={794}
        height={794}
        style={{
          position: "absolute",
          top: -82,
          left: 794,
          width: 794,
          height: 794,
        }}
      />

      {/* Subtle dark veil + soft teal glow so text stays crisp at thumbnail size */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          background:
            "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.1) 0%, rgba(2, 6, 23, 0.28) 55%, rgba(2, 6, 23, 0.62) 100%)",
          display: "flex",
        }}
      />

      {/* Centered safe-zone lockup (stays unclipped even in 1.67:1 LinkedIn DM thumbnails) */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: "38px",
        }}
      >
        <img
          src={logoSrc}
          alt="NH"
          width={184}
          height={184}
          style={{
            width: 184,
            height: 184,
            flexShrink: 0,
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 60,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.05,
              color: "#f8fafc",
            }}
          >
            Nathanial Hapeman
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 600,
              color: "#34d399",
              lineHeight: 1.15,
            }}
          >
            Senior Software Engineer
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 500,
              color: "#67e8f9",
              marginTop: "4px",
              letterSpacing: "0.02em",
            }}
          >
            nhapeman.com
          </div>
        </div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}

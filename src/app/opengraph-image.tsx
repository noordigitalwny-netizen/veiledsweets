import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: made-to-order custom treats in Buffalo, NY`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Reads the bundled font once; cached so the image stays static at build time. */
async function loadSerif() {
  "use cache";
  const buf = await readFile(join(process.cwd(), "src/assets/fonts/CormorantGaramond-SemiBoldItalic.ttf"));
  return new Uint8Array(buf);
}

/** Brand share card, generated at build time from site config. */
export default async function OpengraphImage() {
  const serif = await loadSerif();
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
          background: "linear-gradient(180deg, #FBF6EE 0%, #F3D4CF 100%)",
          color: "#3B2A22",
          fontFamily: "Cormorant",
        }}
      >
        <div
          style={{
            display: "flex",
            padding: "10px 28px",
            borderRadius: 999,
            border: "2px solid #9E5A60",
            color: "#9E5A60",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            fontFamily: "sans-serif",
          }}
        >
          {siteConfig.ordering.badge}
        </div>
        <div style={{ display: "flex", marginTop: 36, fontSize: 132, fontStyle: "italic", fontWeight: 600 }}>{siteConfig.name}</div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 44, fontStyle: "italic", fontWeight: 600, color: "#6B5245" }}>{siteConfig.tagline}</div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 28, color: "#6B5245", fontFamily: "sans-serif" }}>
          {`Order via Instagram ${siteConfig.instagram.handle}`}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Cormorant", data: serif.buffer.slice(serif.byteOffset, serif.byteOffset + serif.byteLength) as ArrayBuffer, style: "italic", weight: 600 }],
    },
  );
}

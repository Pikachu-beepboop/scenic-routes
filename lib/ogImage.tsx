import { ImageResponse } from "next/og";

// Gemeinsames Layout für die Open-Graph-/Twitter-Vorschaubilder (1200×630).
// Wird von app/og/routes/[slug]/route.tsx genutzt; das Standardbild
// public/og/scenic_routes_og.jpg wurde einmalig mit demselben Layout erzeugt.
// Farben aus dem Scenic-Routes-Design (app/page.tsx: --bg, --gold, --cream).

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";
export const OG_ALT = "Scenic Routes – route preview";

const BG = "#0c0b09";
const GOLD = "#C9A86A";
const CREAM = "#EDE5D4";

type OgInput = {
  /** Großer Titel, z. B. Routenname. */
  title: string;
  /** Kleine Zeile über dem Titel, z. B. Land. */
  kicker?: string;
  /** Zeile unter dem Titel. */
  subtitle?: string;
  /** Hintergrundfoto als data:-URL (JPEG/PNG). Ohne Foto: dunkler Verlauf. */
  photo?: string | null;
};

export function renderOgImage({ title, kicker, subtitle, photo }: OgInput) {
  const titleSize = title.length > 42 ? 64 : title.length > 26 ? 78 : 92;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: `linear-gradient(135deg, ${BG} 0%, #1d1912 60%, #2b2418 100%)`,
          color: CREAM,
        }}
      >
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt=""
            width={OG_SIZE.width}
            height={OG_SIZE.height}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : null}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            background:
              "linear-gradient(180deg, rgba(12,11,9,0.15) 0%, rgba(12,11,9,0.45) 45%, rgba(12,11,9,0.92) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 44, height: 2, background: GOLD, marginRight: 16 }} />
            <div
              style={{
                fontSize: 24,
                letterSpacing: 8,
                textTransform: "uppercase",
                color: GOLD,
              }}
            >
              Scenic Routes
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {kicker ? (
              <div
                style={{
                  fontSize: 26,
                  letterSpacing: 6,
                  textTransform: "uppercase",
                  color: GOLD,
                  marginBottom: 14,
                }}
              >
                {kicker}
              </div>
            ) : null}
            <div
              style={{
                fontSize: titleSize,
                lineHeight: 1.02,
                letterSpacing: -2,
                color: CREAM,
                maxWidth: 1040,
              }}
            >
              {title}
            </div>
            {subtitle ? (
              <div
                style={{
                  marginTop: 22,
                  fontSize: 28,
                  color: "rgba(237,229,212,0.82)",
                  maxWidth: 960,
                }}
              >
                {subtitle}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}

/** ArrayBuffer -> data:-URL (läuft in Node und in der Edge-Runtime). */
export function toDataUrl(buffer: ArrayBuffer, mime: string): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return `data:${mime};base64,${btoa(binary)}`;
}

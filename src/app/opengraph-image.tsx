import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { FULL_NAME, getProfile, SITE_URL } from "@/content/profile";
import { DARK_PALETTE } from "./MarkTile";

// English, like the site at its plain addresses. A preview per language
// can come with the Spanish pages
const { role } = getProfile("en");

export const alt = `${FULL_NAME}, ${role}`;
// The size link previews expect
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The address as people type it, without "https://www."
const DOMAIN = new URL(SITE_URL).hostname.replace(/^www\./, "");

// ImageResponse reads only TTF, OTF and WOFF fonts, not the woff2 files
// the site loads, so the two fonts it needs are kept as static TTFs
const readFont = (file: string) =>
  readFile(join(process.cwd(), "src/assets/fonts", file));

// Dark, like the app icons, so it stands out in feeds that show previews
// on white
const OpenGraphImage = async () =>
  new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 96px",
        background: DARK_PALETTE.ink,
        color: DARK_PALETTE.muted,
        fontFamily: "Nunito",
      }}
    >
      {/* The Mark component's drops, in the icons' colors */}
      <svg width={176} height={104} viewBox="0 0 44 26">
        <circle cx="9" cy="18" r="7" fill={DARK_PALETTE.turquoise} />
        <circle cx="24" cy="10" r="4.5" fill={DARK_PALETTE.paper} />
        <circle cx="36" cy="4" r="2.8" fill={DARK_PALETTE.gold} />
      </svg>
      <div
        style={{
          marginTop: 40,
          color: DARK_PALETTE.paper,
          fontFamily: "Quicksand",
          fontSize: 88,
          lineHeight: 1.1,
        }}
      >
        {FULL_NAME}
      </div>
      <div style={{ marginTop: 20, fontSize: 40 }}>{role}</div>
      <div
        style={{
          marginTop: 48,
          width: 96,
          height: 4,
          borderRadius: 2,
          background: DARK_PALETTE.gold,
        }}
      />
      <div style={{ marginTop: 24, fontSize: 30 }}>{DOMAIN}</div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Quicksand",
          data: await readFont("Quicksand-SemiBold.ttf"),
          weight: 600,
          style: "normal",
        },
        {
          name: "Nunito",
          data: await readFont("Nunito-Regular.ttf"),
          weight: 400,
          style: "normal",
        },
      ],
    },
  );

export default OpenGraphImage;

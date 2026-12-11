import { ImageResponse } from "next/og";
import { AUDIT_OFFER, BRAND_NAME, LOCATION_LABEL, TAGLINE } from "@/config/site";
import { ogColours, ogFonts } from "@/lib/og-fonts";

export const alt = `${BRAND_NAME}: ${TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: ogColours.paper,
          color: ogColours.ink,
          fontFamily: "Schibsted Grotesk",
          fontWeight: 500,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderBottom: `2px solid ${ogColours.ink}`,
            paddingBottom: 22,
          }}
        >
          <div style={{ fontFamily: "Newsreader", fontSize: 44, letterSpacing: "-0.01em" }}>{BRAND_NAME}</div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: ogColours.inkFaint,
              paddingBottom: 6,
            }}
          >
            {LOCATION_LABEL}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Newsreader",
            fontSize: 70,
            lineHeight: 1.04,
            letterSpacing: "-0.02em",
          }}
        >
          <span>When customers</span>
          <span>ask AI who to call,</span>
          <span>give it every reason</span>
          <span style={{ display: "flex" }}>
            to say&nbsp;
            <span style={{ fontFamily: "Newsreader Italic", fontStyle: "italic", color: ogColours.accent }}>
              your name.
            </span>
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${ogColours.ink}`,
            paddingTop: 22,
            fontSize: 24,
          }}
        >
          <div style={{ color: ogColours.inkFaint }}>Honest answer engine optimization</div>
          <div style={{ display: "flex" }}>
            Free {AUDIT_OFFER.name} for founding clients&nbsp;
            <span style={{ color: ogColours.accent }}>→</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: ogFonts },
  );
}

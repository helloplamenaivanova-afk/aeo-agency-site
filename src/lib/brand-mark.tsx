import { BRAND_NAME } from "@/config/site";
import { ogColours } from "@/lib/og-fonts";

/** Square monogram built from the first letter of BRAND_NAME, used for the favicon and Apple touch icon. */
export function BrandMark({ size, radius = 0 }: { size: number; radius?: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: ogColours.ink,
        color: ogColours.paper,
        borderRadius: radius,
        fontFamily: "Newsreader",
        fontWeight: 500,
        fontSize: size * 0.78,
        lineHeight: 1,
        paddingTop: size * 0.08,
      }}
    >
      {BRAND_NAME.trim().charAt(0).toUpperCase()}
      <span style={{ color: "#eba78c" }}>.</span>
    </div>
  );
}

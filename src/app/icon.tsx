import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand-mark";
import { ogFonts } from "@/lib/og-fonts";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<BrandMark size={size.width} radius={10} />, { ...size, fonts: ogFonts });
}

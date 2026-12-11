import { readFile } from "node:fs/promises";
import { join } from "node:path";

const fontDir = join(process.cwd(), "src/assets/fonts");

// Satori (next/og) needs static TTF/OTF files, so these are committed rather than loaded via next/font.
// Read once at module scope so the image routes can be prerendered at build time.
const [serif, serifItalic, sans] = await Promise.all([
  readFile(join(fontDir, "Newsreader-Medium.ttf")),
  readFile(join(fontDir, "Newsreader-Italic.ttf")),
  readFile(join(fontDir, "SchibstedGrotesk-Medium.ttf")),
]);

export const ogFonts = [
  { name: "Newsreader", data: serif, style: "normal" as const, weight: 500 as const },
  { name: "Newsreader Italic", data: serifItalic, style: "italic" as const, weight: 500 as const },
  { name: "Schibsted Grotesk", data: sans, style: "normal" as const, weight: 500 as const },
];

export const ogColours = {
  paper: "#f5f1e8",
  paperDeep: "#ece6d8",
  ink: "#1c1b18",
  inkFaint: "#67625a",
  accent: "#9b3b22",
} as const;

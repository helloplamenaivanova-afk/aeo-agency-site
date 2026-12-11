import type { Metadata, Viewport } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import { BRAND_NAME, DESCRIPTION, LOCATION_LABEL, SITE_URL, TAGLINE } from "@/config/site";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  display: "swap",
});

const title = `${BRAND_NAME} | Get recommended when customers ask AI`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${BRAND_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: BRAND_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    siteName: BRAND_NAME,
    title,
    description: `${TAGLINE} ${LOCATION_LABEL}.`,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: `${TAGLINE} ${LOCATION_LABEL}.`,
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f1e8",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${newsreader.variable} ${schibsted.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}

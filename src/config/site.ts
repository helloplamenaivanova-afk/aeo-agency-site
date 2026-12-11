// The working brand name is not final. Change it here and it updates
// everywhere: metadata, header, footer, OG image, favicon, form consent text.
export const BRAND_NAME = "Shortlist YYC";

export const TAGLINE = "Honest answer engine optimization for Calgary businesses.";

export const DESCRIPTION = `${BRAND_NAME} helps Calgary and Canadian businesses get found and recommended when customers ask AI assistants like ChatGPT, Perplexity, Gemini and Google AI Overviews. Evidence-based work, no tricks.`;

// Placeholder: replace with a real, monitored inbox before launch.
// It appears in the CASL sender-identification line under the form.
export const CONTACT_EMAIL = "hello@example.com";

export const LOCATION = {
  city: "Calgary",
  region: "Alberta",
  regionCode: "AB",
  country: "Canada",
  countryCode: "CA",
} as const;

export const LOCATION_LABEL = `${LOCATION.city}, ${LOCATION.region}`;

// Used for canonical URLs, the sitemap and absolute OG image URLs.
// On Vercel, the production domain is picked up automatically if this is unset.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const AUDIT_OFFER = {
  name: "AI Visibility Audit",
  regularPrice: "CAD $497",
} as const;

export const ASSISTANTS = [
  "ChatGPT",
  "Perplexity",
  "Gemini",
  "Google AI Overviews",
  "Claude",
  "Copilot",
] as const;

export const CONSENT_LABEL = `Yes, ${BRAND_NAME} may email me about my audit and related services. I can unsubscribe at any time.`;

export const SENDER_IDENTITY = `${BRAND_NAME}, ${LOCATION.city}, ${LOCATION.region}, ${LOCATION.country}. Contact: ${CONTACT_EMAIL}`;

// Stored verbatim with each submission as the record of what the person agreed to.
export const CONSENT_TEXT = `${CONSENT_LABEL} ${SENDER_IDENTITY}`;

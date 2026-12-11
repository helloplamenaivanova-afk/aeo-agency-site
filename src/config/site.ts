// Change the brand name here and it updates everywhere:
// metadata, header, footer, OG image, favicon, form consent text.
export const BRAND_NAME = "Shortlist";

export const TAGLINE = "Honest answer engine optimization for businesses that want to be recommended by AI.";

// Appears in the CASL sender-identification line under the form, so it must be a monitored inbox.
export const CONTACT_EMAIL = "helloplamenaivanova@gmail.com";

export const LOCATION = {
  city: "Calgary",
  region: "Alberta",
  regionCode: "AB",
  country: "Canada",
  countryCode: "CA",
} as const;

export const LOCATION_LABEL = `${LOCATION.city}, ${LOCATION.region}`;

export const DESCRIPTION = `${BRAND_NAME} helps businesses get found and recommended when customers ask AI assistants like ChatGPT, Perplexity, Gemini and Google AI Overviews. Evidence-based work, no tricks. Based in ${LOCATION_LABEL}.`;

// Used for canonical URLs, the sitemap and absolute OG image URLs.
// On Vercel, the production domain is picked up automatically if this is unset.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const AUDIT_OFFER = {
  name: "AI Visibility Audit",
  price: "Free for our first 10 clients",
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

export const MIN_SECONDS_TO_SUBMIT = 3;

export const FIELD_NAMES = {
  email: "email",
  website: "website",
  businessName: "business_name",
  consent: "consent",
  honeypot: "fax_number",
  startedAt: "started_at",
} as const;

export type AuditFormValues = {
  email: string;
  website: string;
  businessName: string;
  consent: boolean;
};

export type AuditFieldErrors = Partial<Record<"email" | "website" | "businessName" | "consent", string>>;

export type AuditFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      fieldErrors: AuditFieldErrors;
      values: AuditFormValues;
    };

export const initialAuditFormState: AuditFormState = { status: "idle" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;

export function validateEmail(raw: string): { ok: true; value: string } | { ok: false; error: string } {
  const value = raw.trim().toLowerCase();
  if (!value) return { ok: false, error: "Please enter your email address." };
  if (value.length > 254 || !EMAIL_PATTERN.test(value)) {
    return { ok: false, error: "That email address doesn’t look right. Please check it." };
  }
  return { ok: true, value };
}

/**
 * Accepts "example.ca", "www.example.ca/path" or "https://example.ca" and
 * returns a normalized absolute URL such as "https://example.ca".
 */
export function normalizeWebsiteUrl(raw: string): { ok: true; value: string } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, error: "Please enter your website address." };
  if (trimmed.length > 2048 || /\s/.test(trimmed)) {
    return { ok: false, error: "That website address doesn’t look right. Please check it." };
  }

  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    return { ok: false, error: "That website address doesn’t look right. Please check it." };
  }

  const hostLabels = url.hostname.split(".");
  const tld = hostLabels.at(-1) ?? "";
  const isPlausibleHost =
    hostLabels.length >= 2 && hostLabels.every((label) => label.length > 0) && /^[a-z]{2,}$|^xn--/i.test(tld);

  if (!["http:", "https:"].includes(url.protocol) || !isPlausibleHost || url.username || url.password) {
    return { ok: false, error: "Please enter a website address like yourbusiness.ca." };
  }

  url.hash = "";
  const normalized = url.toString();
  return { ok: true, value: url.pathname === "/" && !url.search ? normalized.replace(/\/$/, "") : normalized };
}

export function validateBusinessName(raw: string): { ok: true; value: string | null } | { ok: false; error: string } {
  const value = raw.trim().replace(/\s+/g, " ");
  if (value.length > 200) return { ok: false, error: "Please keep the business name under 200 characters." };
  return { ok: true, value: value || null };
}

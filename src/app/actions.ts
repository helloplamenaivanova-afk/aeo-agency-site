"use server";

import { headers } from "next/headers";
import { CONSENT_TEXT, CONTACT_EMAIL } from "@/config/site";
import {
  FIELD_NAMES,
  MIN_SECONDS_TO_SUBMIT,
  normalizeWebsiteUrl,
  validateBusinessName,
  validateEmail,
  type AuditFieldErrors,
  type AuditFormState,
  type AuditFormValues,
} from "@/lib/audit-request";
import { getSupabaseServerClient } from "@/lib/supabase-server";

function readText(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function submitAuditRequest(_previous: AuditFormState, formData: FormData): Promise<AuditFormState> {
  const values: AuditFormValues = {
    email: readText(formData, FIELD_NAMES.email).slice(0, 320),
    website: readText(formData, FIELD_NAMES.website).slice(0, 2100),
    businessName: readText(formData, FIELD_NAMES.businessName).slice(0, 250),
    consent: formData.get(FIELD_NAMES.consent) === "yes",
  };

  const fail = (message: string, fieldErrors: AuditFieldErrors = {}): AuditFormState => ({
    status: "error",
    message,
    fieldErrors,
    values,
  });

  // Bots that fill every field get a quiet "success" so they don't learn to adapt.
  if (readText(formData, FIELD_NAMES.honeypot).trim() !== "") {
    return { status: "success" };
  }

  const startedAt = Number(readText(formData, FIELD_NAMES.startedAt));
  if (!Number.isFinite(startedAt) || startedAt <= 0) {
    return fail("Something went wrong sending the form. Please refresh the page and try again.");
  }
  if (Date.now() - startedAt < MIN_SECONDS_TO_SUBMIT * 1000) {
    return fail("That was quick. Please take a moment to check your details, then send the form again.");
  }

  const email = validateEmail(values.email);
  const website = normalizeWebsiteUrl(values.website);
  const businessName = validateBusinessName(values.businessName);

  const fieldErrors: AuditFieldErrors = {};
  if (!email.ok) fieldErrors.email = email.error;
  if (!website.ok) fieldErrors.website = website.error;
  if (!businessName.ok) fieldErrors.businessName = businessName.error;
  if (!values.consent) fieldErrors.consent = "Please tick the box so we can email you about your audit.";

  if (!email.ok || !website.ok || !businessName.ok || !values.consent) {
    return fail("Please fix the highlighted fields and send the form again.", fieldErrors);
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    console.error(
      "[audit-request] SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY is not set, so the submission was not saved.",
    );
    return fail(
      `Sorry, we couldn’t send your request just now. Please try again later, or email us at ${CONTACT_EMAIL}.`,
    );
  }

  const userAgent = (await headers()).get("user-agent")?.slice(0, 512) ?? null;

  // No .select(): the anon role has insert-only access, so asking for the row back would fail RLS.
  const { error } = await supabase.from("audit_requests").insert({
    email: email.value,
    website_url: website.value,
    business_name: businessName.value,
    consent: true,
    consent_text: CONSENT_TEXT,
    source: "landing",
    user_agent: userAgent,
  });

  if (error) {
    console.error("[audit-request] Supabase insert failed:", error.code, error.message);
    return fail(
      `Sorry, we couldn’t send your request just now. Please try again, or email us at ${CONTACT_EMAIL}.`,
    );
  }

  return { status: "success" };
}

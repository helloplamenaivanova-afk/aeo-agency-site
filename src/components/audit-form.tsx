"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { submitAuditRequest } from "@/app/actions";
import { CONSENT_LABEL, CONTACT_EMAIL, SENDER_IDENTITY } from "@/config/site";
import {
  FIELD_NAMES,
  initialAuditFormState,
  type AuditFieldErrors,
  type AuditFormValues,
} from "@/lib/audit-request";

const emptyValues: AuditFormValues = { email: "", website: "", businessName: "", consent: false };
const fieldOrder = ["email", "website", "businessName", "consent"] as const;

const inputClass =
  "block w-full rounded-none border-0 border-b border-paper/40 bg-transparent px-0 py-3 text-lg text-paper placeholder:text-paper/55 transition-[border-color,box-shadow] duration-150 hover:border-paper/70 focus:border-accent-on-ink focus:shadow-[0_2px_0_0_var(--color-accent-on-ink)] focus-visible:outline-none aria-[invalid=true]:border-accent-on-ink";

export function AuditForm() {
  const [state, formAction, pending] = useActionState(submitAuditRequest, initialAuditFormState);
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const input = startedAtRef.current;
    if (input && !input.value) {
      // Setting defaultValue too means React's post-action form reset keeps it.
      input.defaultValue = String(Date.now());
    }
  }, []);

  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
    } else if (state.status === "error") {
      const firstInvalid = fieldOrder.find((field) => state.fieldErrors[field]);
      const target = firstInvalid
        ? formRef.current?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)
        : statusRef.current;
      target?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="border-t border-paper/25 pt-8" role="status">
        <h3 ref={successRef} tabIndex={-1} className="font-serif text-3xl leading-tight text-paper sm:text-4xl">
          Thank you. Your request is in.
        </h3>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-paper-on-ink">
          We’ll be in touch by email to confirm the details and next steps. If you don’t see anything from us, check
          your spam folder or write to{" "}
          <a className="link-underline text-paper" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    );
  }

  const values = state.status === "error" ? state.values : emptyValues;
  const errors: AuditFieldErrors = state.status === "error" ? state.fieldErrors : {};
  const describedBy = (field: keyof AuditFieldErrors, hint?: string) =>
    [hint, errors[field] ? `${id}-${field}-error` : null].filter(Boolean).join(" ") || undefined;

  return (
    <form ref={formRef} action={formAction} noValidate className="space-y-8" aria-describedby={`${id}-status`}>
      <p
        id={`${id}-status`}
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className={
          state.status === "error"
            ? "border-l-2 border-accent-on-ink py-1 pl-4 text-base leading-relaxed text-paper"
            : "sr-only"
        }
      >
        {state.status === "error" ? state.message : ""}
      </p>

      <Field id={`${id}-email`} label="Email" error={errors.email} errorId={`${id}-email-error`}>
        <input
          id={`${id}-email`}
          data-field="email"
          name={FIELD_NAMES.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          required
          aria-required="true"
          placeholder="you@yourbusiness.ca"
          defaultValue={values.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy("email")}
          className={inputClass}
        />
      </Field>

      <Field
        id={`${id}-website`}
        label="Website"
        hint="With or without https://"
        hintId={`${id}-website-hint`}
        error={errors.website}
        errorId={`${id}-website-error`}
      >
        <input
          id={`${id}-website`}
          data-field="website"
          name={FIELD_NAMES.website}
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          required
          aria-required="true"
          placeholder="yourbusiness.ca"
          defaultValue={values.website}
          aria-invalid={errors.website ? true : undefined}
          aria-describedby={describedBy("website", `${id}-website-hint`)}
          className={inputClass}
        />
      </Field>

      <Field
        id={`${id}-business`}
        label="Business name"
        optional
        error={errors.businessName}
        errorId={`${id}-businessName-error`}
      >
        <input
          id={`${id}-business`}
          data-field="businessName"
          name={FIELD_NAMES.businessName}
          type="text"
          autoComplete="organization"
          defaultValue={values.businessName}
          aria-invalid={errors.businessName ? true : undefined}
          aria-describedby={describedBy("businessName")}
          className={inputClass}
        />
      </Field>

      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${id}-fax`}>Leave this field empty</label>
        <input id={`${id}-fax`} name={FIELD_NAMES.honeypot} type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedAtRef} type="hidden" name={FIELD_NAMES.startedAt} />

      <div>
        <div className="flex items-start gap-4">
          <input
            id={`${id}-consent`}
            data-field="consent"
            name={FIELD_NAMES.consent}
            type="checkbox"
            value="yes"
            required
            aria-required="true"
            defaultChecked={values.consent}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={[`${id}-sender`, errors.consent ? `${id}-consent-error` : null]
              .filter(Boolean)
              .join(" ")}
            className="mt-1 size-5 shrink-0 cursor-pointer accent-paper"
          />
          <label htmlFor={`${id}-consent`} className="cursor-pointer text-base leading-relaxed text-paper">
            {CONSENT_LABEL}
          </label>
        </div>
        {errors.consent ? (
          <p id={`${id}-consent-error`} className="mt-2 pl-9 text-sm text-accent-on-ink">
            {errors.consent}
          </p>
        ) : null}
        <p id={`${id}-sender`} className="mt-3 pl-9 text-sm leading-relaxed text-paper-on-ink">
          {SENDER_IDENTITY}
        </p>
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:gap-6">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-13 items-center justify-center gap-3 bg-paper px-7 text-base font-medium text-ink transition-colors duration-150 hover:bg-accent-on-ink disabled:cursor-progress disabled:opacity-70"
        >
          {pending ? "Sending…" : "Request my free audit"}
          <span aria-hidden="true">→</span>
        </button>
        <p className="text-sm text-paper-on-ink">No obligation. We reply by email.</p>
      </div>

      <noscript>
        <p className="text-sm text-paper-on-ink">
          This form needs JavaScript. You can also request your audit by emailing{" "}
          <a className="link-underline text-paper" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </noscript>
    </form>
  );
}

function Field({
  id,
  label,
  optional,
  hint,
  hintId,
  error,
  errorId,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  hintId?: string;
  error?: string;
  errorId: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="eyebrow text-paper-on-ink">
          {label}
          {optional ? <span className="ml-2 normal-case tracking-normal">(optional)</span> : null}
        </label>
        {hint ? (
          <span id={hintId} className="text-xs text-paper-on-ink">
            {hint}
          </span>
        ) : null}
      </div>
      {children}
      {error ? (
        <p id={errorId} className="mt-2 text-sm text-accent-on-ink">
          {error}
        </p>
      ) : null}
    </div>
  );
}

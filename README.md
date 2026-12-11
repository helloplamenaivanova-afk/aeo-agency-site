# Shortlist: landing page (v1)

A one-page marketing site for Shortlist, an honest AEO (answer engine optimization) agency based in Calgary, Alberta that works with businesses anywhere. It explains the offer (a free AI Visibility Audit for our first 10 clients) and collects audit requests into Supabase.

- **Framework:** Next.js 16 (App Router, TypeScript, Cache Components), Tailwind CSS v4
- **Hosting:** Vercel (zero-config)
- **Form storage:** Supabase Postgres, written server-side only through a Next.js Server Action
- **No paid services, no analytics, no third-party scripts**

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the Supabase values (optional for local UI work)
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run lint    # ESLint
npm run build   # production build (also type-checks)
npm run start   # serve the production build
```

The site builds and runs without any env vars. If the Supabase variables are missing, the form shows a friendly "couldn't send your request" message (with the contact email) and logs a server-side error instead of crashing.

## Changing the brand name

The agency name is "Shortlist". Everything brand-related lives in **`src/config/site.ts`**:

| Constant | Used for |
| --- | --- |
| `BRAND_NAME` | Header, footer, page title, meta/OG/Twitter tags, OG image, favicon monogram (first letter), JSON-LD, form consent text |
| `TAGLINE` | Footer, OG/Twitter description, OG image alt text |
| `DESCRIPTION` | Meta description, JSON-LD |
| `CONTACT_EMAIL` | Contact inbox (`helloplamenaivanova@gmail.com`). Used in the CASL sender line, error messages, footer and JSON-LD, so keep it a monitored address |
| `LOCATION` | The agency's home base, "Calgary, Alberta". Shown as "Based in Calgary, Alberta" in the footer and offer details, in the CASL sender line, the meta description and the JSON-LD address. The marketing copy itself isn't tied to a location. |
| `AUDIT_OFFER` | Audit name and price label ("Free for our first 10 clients") |

Change the value there and redeploy; nothing else needs editing. Page copy lives in `src/content/home.ts` and `src/app/page.tsx`.

## Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `SUPABASE_URL` | Yes, for the form to save | Your project URL, e.g. `https://abcd1234.supabase.co` (Supabase dashboard → Project Settings → API) |
| `SUPABASE_PUBLISHABLE_KEY` | Yes, for the form to save | The project's **publishable** key (`sb_publishable_…`, Project Settings → API Keys). Read only on the server. Don't prefix it with `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site URL for metadata, sitemap and absolute OG image URLs. On Vercel it falls back to the production domain (`VERCEL_PROJECT_PRODUCTION_URL`) automatically. |

In Vercel: **Project → Settings → Environment Variables**, add both Supabase variables for Production (and Preview if you want previews to save submissions), then redeploy.

The key is only read in `src/lib/supabase-server.ts`, which imports `server-only`, so the build fails if it's ever pulled into client code. The browser never talks to Supabase directly. No service role key is needed: the publishable key acts as the `anon` role, and RLS limits that role to inserting consented rows (see below).

## Database: running the migration

The table definition is in `supabase/migrations/20261211000000_audit_requests.sql`. It creates `public.audit_requests`:

| Column | Type |
| --- | --- |
| `id` | `uuid` primary key, default `gen_random_uuid()` |
| `created_at` | `timestamptz`, default `now()` |
| `email` | `text not null` |
| `website_url` | `text not null` (normalized, e.g. `https://example.ca`) |
| `business_name` | `text` |
| `consent` | `boolean not null` (a check constraint requires `true`) |
| `consent_text` | `text not null`: the exact consent wording shown, including the sender identity line |
| `source` | `text`, default `'landing'` |
| `user_agent` | `text` |

Access control:

- Row Level Security is **enabled**.
- All privileges are revoked from `anon` and `authenticated`, then `anon` is granted **insert only**.
- One policy, `anon can insert consented audit requests`, allows anon inserts only when `consent = true`, `length(email) <= 320` and `length(website_url) <= 2048`.
- Nobody can read rows through the public API. Because anon has no select, the server action inserts with the default minimal return (no `.select()`).

View submissions in the Supabase dashboard's Table Editor.

**Option A, the dashboard (simplest):** open your project → SQL Editor → New query, paste the contents of the migration file, and run it.

**Option B, the Supabase CLI:**

```bash
npx supabase login
npx supabase link --project-ref <your-project-ref>
npx supabase db push
```

## How the form works

- `src/components/audit-form.tsx` (client) posts to the Server Action `submitAuditRequest` in `src/app/actions.ts` via `useActionState`.
- Fields: email (required), website URL (required, accepts `example.ca`, `www.example.ca` or `https://example.ca` and normalizes to `https://…`), optional business name, and a required consent checkbox (unchecked by default).
- **CASL:** the checkbox label and the sender identity line (brand name, Calgary, Alberta, Canada, contact email) are built from `src/config/site.ts`. The exact wording is stored in `consent_text` with each row.
- **Validation:** done on the server (`src/lib/audit-request.ts`). On error, the user's input is kept, fields are marked `aria-invalid` with linked messages, and focus moves to the first problem.
- **Spam protection (no third parties):**
  - a visually hidden honeypot field (`fax_number`). If it's filled, the server pretends to succeed and saves nothing.
  - a minimum time-to-submit check: the form records when it loaded, and submissions within 3 seconds are rejected with a "please check your details and send again" message (input kept). Change `MIN_SECONDS_TO_SUBMIT` in `src/lib/audit-request.ts`.
  - the form needs JavaScript to submit; a `<noscript>` note offers the email address instead.

## Project structure

```
src/
  app/
    layout.tsx            fonts, metadata, viewport
    page.tsx              the one-page site, plus JSON-LD (ProfessionalService + FAQPage)
    actions.ts            server action: validate, spam checks, insert into Supabase
    opengraph-image.tsx   generated OG/social image (uses BRAND_NAME)
    icon.tsx, apple-icon.tsx  generated favicon / touch icon (monogram from BRAND_NAME)
    robots.ts, sitemap.ts
    globals.css           Tailwind theme tokens (palette, fonts) and base styles
  components/             header, footer, section shell, audit form
  config/site.ts          brand constants: change the name here
  content/home.ts         page copy: levers, audit details, FAQ
  lib/                    validation, server-only Supabase client, OG font loading
  assets/fonts/           static TTFs used only by the OG image/icon generator
supabase/migrations/      SQL for the audit_requests table
```

## Design notes

- **Type:** Newsreader (display serif, with optical sizing and italics) paired with Schibsted Grotesk (body sans), both loaded with `next/font` and self-hosted at build time. Both are open-source (SIL Open Font License). Static TTF copies in `src/assets/fonts` are used only for the generated OG image and icons.
- **Palette:** warm paper `#F5F1E8`, deeper paper `#ECE6D8`, near-black ink `#1C1B18`, and one quiet accent, a sandstone rust `#9B3B22` (a nod to Calgary's sandstone buildings). All text pairs meet WCAG AA contrast.
- **Layout:** 12-column editorial grid, numbered sections with thin rules, generous whitespace, an inverted ink section for the form. Motion is limited to a short fade-in on the hero, and it's disabled for `prefers-reduced-motion`.

## Content rules (keep these when editing copy)

- No invented statistics, percentages, testimonials, client names or logos, case studies, awards, team bios or reviews. No "trusted by" strips.
- No guarantees of results. Monthly plans are "priced after your audit".
- Canadian English spelling (colour, centre, favour; "optimization" is fine).
- Plain language, no buzzwords.

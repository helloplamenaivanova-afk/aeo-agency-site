import { BRAND_NAME, CONTACT_EMAIL, LOCATION_LABEL, TAGLINE } from "@/config/site";

async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-paper">
      <div className="container-page">
        <div className="flex flex-col gap-10 border-t border-paper/20 py-12 sm:flex-row sm:items-end sm:justify-between sm:py-16">
          <div>
            <p className="font-serif text-3xl tracking-[-0.01em] sm:text-4xl">{BRAND_NAME}</p>
            <p className="mt-3 max-w-[36ch] text-paper-on-ink">{TAGLINE}</p>
          </div>
          <div className="space-y-1.5 text-sm text-paper-on-ink sm:text-right">
            <p>Based in {LOCATION_LABEL}</p>
            <p>
              <a className="link-underline text-paper" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              © <CurrentYear /> {BRAND_NAME}
            </p>
            <p className="pt-3">
              <a className="link-underline" href="#top">
                Back to top
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

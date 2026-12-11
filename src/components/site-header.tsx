import { BRAND_NAME, LOCATION_LABEL } from "@/config/site";

const navItems = [
  { href: "#shift", label: "The shift" },
  { href: "#approach", label: "Approach" },
  { href: "#audit", label: "The audit" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="container-page">
      <div className="flex items-center justify-between gap-6 border-b border-ink py-5">
        <a href="#top" className="font-serif text-[1.5rem] leading-none tracking-[-0.01em] sm:text-[1.75rem]">
          {BRAND_NAME}
        </a>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex gap-8 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-ink-soft decoration-1 underline-offset-[0.3em] transition-colors hover:text-ink hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#request"
          className="inline-flex min-h-11 items-center border border-ink px-4 text-sm font-medium transition-colors duration-150 hover:bg-ink hover:text-paper"
        >
          Free audit
        </a>
      </div>
      <div className="eyebrow hidden justify-between border-b border-rule py-2.5 text-[0.6875rem] text-ink-faint sm:flex">
        <span>Answer engine optimization</span>
        <span>{LOCATION_LABEL}</span>
        <span>Now taking founding clients</span>
      </div>
    </header>
  );
}

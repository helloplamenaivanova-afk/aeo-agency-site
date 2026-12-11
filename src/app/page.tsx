import { AuditForm } from "@/components/audit-form";
import { Section } from "@/components/section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  ASSISTANTS,
  AUDIT_OFFER,
  BRAND_NAME,
  CONTACT_EMAIL,
  DESCRIPTION,
  LOCATION,
  LOCATION_LABEL,
  SITE_URL,
} from "@/config/site";
import {
  auditChecks,
  auditDeliverables,
  comparison,
  exampleQuestions,
  faqs,
  levers,
  steps,
  wontDo,
} from "@/content/home";

const assistantList = `${ASSISTANTS.slice(0, -1).join(", ")} or ${ASSISTANTS.at(-1)}`;

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <div id="top" />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Section
          id="shift"
          number="01"
          label="The shift"
          title="People used to search. Now they ask."
          intro={
            <>
              <p>
                Finding a local business used to mean typing a few words into Google and scanning a page of links. More
                and more, people skip that step. They ask an assistant a full question, the way they’d ask a friend, and
                get back a short written answer.
              </p>
              <p>
                That answer usually names only a handful of businesses. If an assistant doesn’t know enough about you,
                or isn’t confident in what it finds, it simply leaves you out. Your customers never see what they
                missed.
              </p>
            </>
          }
        >
          <ComparisonTable />
        </Section>
        <Approach />
        <Offer />
        <Faq />
        <RequestAudit />
      </main>
      <SiteFooter />
      <StructuredData />
    </>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="container-page pt-14 pb-20 sm:pt-20 lg:pt-28 lg:pb-28">
      <div className="grid gap-y-16 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-8">
          <p className="eyebrow rise text-ink-faint">Honest answer engine optimization</p>
          <h1
            id="hero-heading"
            className="mt-7 font-serif text-[2.75rem] leading-[1.02] font-normal tracking-[-0.022em] xs:text-[3.25rem] sm:text-[4rem] lg:text-[4.75rem] xl:text-[5.25rem]"
          >
            When customers ask AI who to call, give it every reason to say{" "}
            <em className="text-accent">your&nbsp;name.</em>
          </h1>
          <p
            className="rise mt-8 max-w-[38rem] text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed"
            style={{ animationDelay: "120ms" }}
          >
            {BRAND_NAME} helps Calgary and Canadian businesses show up, and get recommended, when people ask{" "}
            {assistantList}. We do it the honest way: by improving the evidence those tools rely on.
          </p>
          <div
            className="rise mt-10 flex flex-col gap-x-8 gap-y-5 xs:flex-row xs:items-center"
            style={{ animationDelay: "200ms" }}
          >
            <a href="#request" className="btn-primary">
              Request your free audit <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a href="#approach" className="link-underline self-start text-base xs:self-auto">
              See what we look at
            </a>
          </div>
          <p className="rise mt-5 text-sm text-ink-faint" style={{ animationDelay: "200ms" }}>
            Free for founding clients. Normally {AUDIT_OFFER.regularPrice}.
          </p>
        </div>

        <aside
          aria-labelledby="questions-heading"
          className="rise lg:col-span-4 lg:self-end"
          style={{ animationDelay: "320ms" }}
        >
          <div className="border-t border-ink pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <h2 id="questions-heading" className="eyebrow text-ink-faint">
              The kind of question your customers ask
            </h2>
            <ul className="mt-3 divide-y divide-rule">
              {exampleQuestions.map((question) => (
                <li key={question} className="py-4 font-serif text-xl leading-snug italic text-ink">
                  “{question}”
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

function ComparisonTable() {
  return (
    <div className="mt-14 overflow-x-auto">
      <table className="w-full min-w-[20rem] border-collapse text-left">
        <caption className="sr-only">{comparison.caption}</caption>
        <thead>
          <tr className="border-b border-ink">
            <th scope="col" className="eyebrow w-1/2 py-4 pr-6 align-bottom font-medium text-ink-faint">
              {comparison.columns[0]}
            </th>
            <th scope="col" className="eyebrow w-1/2 py-4 align-bottom font-medium text-accent">
              {comparison.columns[1]}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">
          {comparison.rows.map(([before, after]) => (
            <tr key={before}>
              <td className="py-5 pr-6 align-top text-base leading-snug text-ink-faint sm:text-lg">{before}</td>
              <td className="py-5 align-top font-serif text-lg leading-snug sm:text-xl">{after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Approach() {
  return (
    <Section
      id="approach"
      number="02"
      label="What we look at"
      title="We work on the evidence, not the algorithm."
      intro={
        <p>
          Nobody outside these companies knows exactly how assistants choose their answers, and anyone who says
          otherwise is guessing. What is clear is that they draw on what the web says about you. So that’s what we
          improve, in five places.
        </p>
      }
    >
      <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
        {levers.map((lever, index) => (
          <article key={lever.title} className="border-t border-ink pt-5">
            <p className="font-serif text-base italic text-accent" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-serif text-2xl leading-tight">{lever.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{lever.body}</p>
          </article>
        ))}
        <aside aria-labelledby="wont-do-heading" className="bg-paper-deep p-6 sm:p-7">
          <h3 id="wont-do-heading" className="font-serif text-2xl leading-tight">
            What we won’t do
          </h3>
          <ul className="mt-4 space-y-2.5 text-ink-soft">
            {wontDo.map((item) => (
              <li key={item} className="flex gap-3 leading-snug">
                <span aria-hidden="true" className="text-accent">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}

function Offer() {
  return (
    <Section
      id="audit"
      number="03"
      label="The offer"
      title="Start with a free AI Visibility Audit."
      intro={
        <p>
          We’re taking on a small group of founding clients in Calgary and across Canada. For them, the audit is free.
          It shows you how the assistants see your business today, and what’s worth fixing first.
        </p>
      }
    >
      <div className="mt-14 border border-ink">
        <div className="grid gap-8 border-b border-ink p-6 sm:p-10 md:grid-cols-[auto_1fr] md:items-end md:gap-14">
          <div>
            <p className="eyebrow text-ink-faint">Founding client price</p>
            <p className="mt-3 font-serif text-7xl leading-none tracking-[-0.02em] sm:text-8xl">Free</p>
            <p className="mt-3 text-ink-soft">
              Normally <span className="line-through decoration-accent decoration-2">{AUDIT_OFFER.regularPrice}</span>
              <span className="sr-only"> (regular price)</span>
            </p>
          </div>
          <div className="md:pb-1">
            <p className="max-w-[44ch] text-lg leading-relaxed text-ink-soft">
              One business, one location, one clear report. No obligation to continue afterwards.
            </p>
            <a href="#request" className="btn-primary mt-6">
              Request your audit <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="grid md:grid-cols-2">
          <div className="border-b border-ink p-6 sm:p-10 md:border-r md:border-b-0">
            <h3 className="eyebrow text-ink-faint">What we check</h3>
            <ul className="mt-5 divide-y divide-rule">
              {auditChecks.map((item) => (
                <li key={item} className="py-3.5 leading-relaxed first:pt-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-paper-deep/60 p-6 sm:p-10">
            <h3 className="eyebrow text-ink-faint">What you get back</h3>
            <ul className="mt-5 divide-y divide-rule">
              {auditDeliverables.map((item) => (
                <li key={item} className="py-3.5 font-serif text-xl leading-snug first:pt-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <h3 className="font-serif text-3xl leading-tight sm:text-4xl">Then, monthly optimization.</h3>
        </div>
        <div className="space-y-4 text-lg leading-relaxed text-ink-soft md:col-span-7">
          <p>
            If you’d like help acting on what the audit finds, we work with you month to month: reviews, your Google
            Business Profile, listings, your website and earning credible mentions, with a short written update each
            month on what we did and what changed.
          </p>
          <p className="text-ink">
            <strong className="font-medium">Monthly plans are priced after your audit</strong>, based on what actually
            needs doing.
          </p>
        </div>
      </div>

      <div className="mt-16">
        <h3 className="eyebrow text-ink-faint">How it works</h3>
        <ol className="mt-5 grid gap-x-8 gap-y-8 border-t border-ink pt-6 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <p className="font-serif text-4xl leading-none text-accent" aria-hidden="true">
                {index + 1}
              </p>
              <p className="mt-3 font-medium">{step.title}</p>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

function Faq() {
  return (
    <Section id="faq" number="04" label="Questions" title="Fair questions, straight answers.">
      <div className="mt-12 border-t border-ink">
        {faqs.map((faq) => (
          <details key={faq.question} className="group border-b border-rule">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-serif text-xl leading-snug transition-colors hover:text-accent sm:text-2xl [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className="mt-1 font-sans text-2xl leading-none font-light text-accent transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-[62ch] pr-10 pb-7 text-lg leading-relaxed text-ink-soft">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

function RequestAudit() {
  return (
    <section id="request" aria-labelledby="request-heading" className="on-ink bg-ink text-paper">
      <div className="container-page grid gap-y-14 py-20 sm:py-24 lg:grid-cols-12 lg:gap-x-12 lg:py-32">
        <div className="lg:col-span-5">
          <p className="flex items-baseline gap-3">
            <span className="font-serif text-lg italic text-accent-on-ink">05</span>
            <span className="eyebrow text-paper-on-ink">Request your audit</span>
          </p>
          <h2
            id="request-heading"
            className="mt-8 max-w-[16ch] font-serif text-[2.375rem] leading-[1.05] font-normal tracking-[-0.015em] sm:text-5xl lg:text-[3.5rem]"
          >
            Request your free AI Visibility Audit.
          </h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-paper-on-ink">
            Tell us where to find you online. We’ll reply by email to confirm the details, then get to work.
          </p>
          <dl className="mt-10 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-paper/20 pt-6 text-sm">
            <dt className="eyebrow pt-0.5 text-paper-on-ink">Price</dt>
            <dd>Free for founding clients (normally {AUDIT_OFFER.regularPrice})</dd>
            <dt className="eyebrow pt-0.5 text-paper-on-ink">Covers</dt>
            <dd>{ASSISTANTS.join(", ")}</dd>
            <dt className="eyebrow pt-0.5 text-paper-on-ink">Based in</dt>
            <dd>{LOCATION_LABEL}</dd>
          </dl>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
          <AuditForm />
        </div>
      </div>
    </section>
  );
}

function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#business`,
        name: BRAND_NAME,
        description: DESCRIPTION,
        url: SITE_URL,
        email: CONTACT_EMAIL,
        address: {
          "@type": "PostalAddress",
          addressLocality: LOCATION.city,
          addressRegion: LOCATION.regionCode,
          addressCountry: LOCATION.countryCode,
        },
        areaServed: [
          { "@type": "City", name: LOCATION.city },
          { "@type": "Country", name: LOCATION.country },
        ],
        knowsAbout: ["Answer engine optimization", "Local search", "Google Business Profile"],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

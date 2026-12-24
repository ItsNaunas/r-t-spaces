import Image from "next/image";
import Link from "next/link";
import { FinalCtaSection, SiteFooter } from "@/components/StudioSections";
import { GradientBars } from "@/components/ui/gradient-bars";
import { BookOnlineLink } from "@/components/booking/BookOnlineLink";
import { PriceSummary } from "@/components/PriceSummary";
import { BUSINESS_ID, breadcrumbJsonLd, faqJsonLd, jsonLdString } from "@/lib/schema";
import { LANDING_PAGES, NEARBY_AREAS, PRICES, SITE } from "@/lib/site";

export type LandingSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LandingFaq = { question: string; answer: string };

export type LandingContent = {
  /** Route, e.g. "/photo-studio-hire-manor-park". */
  path: string;
  /** Short name for the breadcrumb and analytics. */
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  /** Opening paragraph, shown in the hero. */
  intro: string;
  image: { src: string; alt: string };
  sections: LandingSection[];
  faqs: LandingFaq[];
  cta: { heading: string; text: string };
  /** Service structured data for this page. */
  service: { name: string; serviceType: string; description: string };
};

const MORE_LINKS = [
  { href: "/studio", label: "Photos of the studio" },
  { href: "/equipment", label: "Full equipment list" },
  { href: "/services", label: "All prices" },
  { href: "/faq", label: "FAQ" },
];

function serviceJsonLd(content: LandingContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: content.service.name,
    serviceType: content.service.serviceType,
    description: content.service.description,
    url: `${SITE.url}${content.path}`,
    provider: { "@id": BUSINESS_ID },
    areaServed: [...NEARBY_AREAS, "East London"].map((name) => ({ "@type": "Place", name })),
    offers: {
      "@type": "Offer",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: PRICES.hourly,
        priceCurrency: "GBP",
        unitCode: "HUR",
        unitText: "hour",
      },
    },
  };
}

/**
 * Shared layout for the SEO landing pages. Uses the site's existing hero band,
 * FAQ cards, final CTA and footer so the new pages match the rest of the site.
 */
export function LandingPage({ content }: { content: LandingContent }) {
  const slug = content.path.replace(/^\//, "");
  const related = [
    ...LANDING_PAGES.filter((p) => p.href !== content.path),
    ...MORE_LINKS,
  ];
  const structuredData = [
    breadcrumbJsonLd([{ name: content.breadcrumb, path: content.path }]),
    serviceJsonLd(content),
    faqJsonLd(content.faqs),
  ];

  return (
    <div className="bg-[var(--base)]">
      {structuredData.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(data) }}
        />
      ))}

      {/* Hero band */}
      <section
        className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
        style={{ backgroundColor: "var(--hero-background)" }}
      >
        <GradientBars colors={["var(--primary)", "transparent"]} />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
            <div className="max-w-2xl">
              <nav aria-label="Breadcrumb" className="mb-4 text-sm text-[var(--primary)]/70">
                <Link href="/" className="underline-offset-4 hover:underline">
                  Home
                </Link>
                <span aria-hidden="true"> / </span>
                <span>{content.breadcrumb}</span>
              </nav>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--primary)]/80 sm:text-sm sm:tracking-[0.4em]">
                {content.eyebrow}
              </p>
              <h1 className="font-heading text-4xl leading-tight text-[var(--primary)] sm:text-5xl lg:text-6xl">
                {content.h1}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-[var(--primary)]/90">{content.intro}</p>
              <PriceSummary className="mt-6 max-w-xl" />
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <BookOnlineLink offer="hire" location={`${slug}_hero`} className="btn-primary text-center">
                  Check availability and book
                </BookOnlineLink>
                <Link href="/services" className="btn-secondary text-center">
                  See all prices
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-[var(--primary)] bg-[var(--primary)] shadow-2xl">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="w-full">
        {/* Body copy */}
        <div className="bg-white">
          <div className="container mx-auto max-w-3xl space-y-12 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-2xl font-bold leading-tight text-[var(--primary)] sm:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-lg leading-relaxed text-[var(--muted-plum)]">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-5 space-y-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[var(--muted-plum)]">
                        <svg
                          className="mt-1 h-5 w-5 flex-shrink-0 text-[var(--primary)]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-lg leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Booking call to action */}
            <section className="rounded-2xl border-2 border-[var(--primary)]/30 bg-[var(--base)] p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-[var(--primary)] sm:text-3xl">
                {content.cta.heading}
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-[var(--muted-plum)]">{content.cta.text}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <BookOnlineLink offer="hire" location={`${slug}_body`} className="btn-primary text-center">
                  Check availability and book
                </BookOnlineLink>
                <a
                  href={SITE.phoneHref}
                  className="text-center font-semibold text-[var(--primary)] underline underline-offset-4"
                >
                  Or call {SITE.phoneDisplay}
                </a>
              </div>
            </section>
          </div>
        </div>

        {/* FAQs */}
        <section className="border-t border-[var(--lavender)] bg-[var(--base)] py-16 md:py-24">
          <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 text-xs uppercase tracking-[0.4em] text-[var(--muted-plum)]">FAQ</p>
            <h2 className="font-heading text-3xl font-bold leading-tight text-[var(--primary)] sm:text-4xl">
              Common questions
            </h2>
            <div className="mt-8 space-y-4">
              {content.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[var(--border)] bg-white p-6 sm:p-8"
                >
                  <h3 className="font-heading text-xl font-semibold text-[var(--primary)]">
                    {faq.question}
                  </h3>
                  <p className="mt-3 leading-relaxed text-[var(--muted-plum)]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related pages */}
        <section className="bg-white py-12 md:py-16">
          <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-xl font-bold text-[var(--primary)] sm:text-2xl">
              More about the studio
            </h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {related.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex rounded-full border border-[var(--primary)]/30 px-4 py-2 text-sm font-medium text-[var(--primary)] transition hover:border-[var(--primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <FinalCtaSection />
      <SiteFooter />
    </div>
  );
}

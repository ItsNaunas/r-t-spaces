import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/StudioSections";
import { GradientBars } from "@/components/ui/gradient-bars";
import { pageMetadata } from "@/lib/seo";
import { ADDRESS_ONE_LINE, SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Notice",
  description:
    "How RT Spaces Photography Studio in Manor Park, East London collects and uses personal data under UK GDPR, who we share it with, and how to use your rights.",
  path: "/privacy",
  noindex: false,
});

const LAST_UPDATED = "December 2026";

type Section = { title: string; paragraphs?: string[]; items?: string[]; after?: string[] };

const sections: Section[] = [
  {
    title: "1. Who we are",
    paragraphs: [
      `${SITE.name} is the controller of the personal data described in this notice. That means we decide how and why it's used.`,
      `Address: ${ADDRESS_ONE_LINE}. Email: ${SITE.email}. Phone: ${SITE.phoneDisplay}.`,
      "If you have a question about your data or want to use any of your rights, contact us using these details.",
    ],
  },
  {
    title: "2. What we collect",
    items: [
      "Booking and contact details: your name, email address, phone number, the date, time and package you book, any notes you send us, and whether you've paid.",
      "Payments: card payments are taken by Stripe on its own secure payment page. We don't see or store your full card number. We receive confirmation of the payment, the amount and the booking it's for.",
      "Scheduling: when you pick a time, your name, email address and booking time are passed to Cal.com, which we use to run the studio diary.",
      "Gift vouchers: your name and email address, and the recipient's name, email address and message if you give them.",
      "Memberships: your name, email address and payment details, handled through Stripe.",
      "Messages: when you email, call or message us (including on Instagram), we keep the message and your contact details so we can reply.",
      "Email sign-up: your email address, if you sign up to hear about studio offers and news.",
      "Website use: basic visit statistics from Vercel Web Analytics, such as pages viewed and the website that sent you. We also set our own cookie, called rt_src, which records the link or website that brought you to us (for example Instagram). It doesn't contain your name or contact details. It lasts 30 days, and if you book, the source is saved with your booking.",
      "Business contact details: for businesses we think might use the studio, such as clothing brands and photographers, we may note a business name, contact name, business email address or social media handle that the business has published.",
    ],
  },
  {
    title: "3. How we use it, and our lawful bases",
    paragraphs: ["UK data protection law says we need a lawful basis for each use. Ours are:"],
    items: [
      "Contract: to take and manage your booking, voucher or membership. That includes taking payment, sending confirmations and balance payment links, and arranging your session.",
      "Legitimate interests: to answer your enquiries and messages.",
      "Legitimate interests: to run and improve the business. For example, we may email you once if you start a booking but don't finish paying, ask for a review after your session, and see which links bring us bookings.",
      "Legitimate interests: to contact businesses about the studio (business-to-business marketing). If you'd rather not hear from us, reply \"no thanks\" or email us and we'll stop.",
      "Consent: to send studio offers and news to people who signed up. You can withdraw your consent at any time by emailing us or using the unsubscribe link in any of these emails.",
      "Legal obligation: to keep the accounting and tax records the law requires.",
    ],
  },
  {
    title: "4. Who we share it with",
    paragraphs: [
      "We don't sell your personal data. We share it only with the service providers that run our booking system and website, and only so they can provide that service to us:",
    ],
    items: [
      "Stripe: card payments, deposits, balances, gift vouchers and memberships.",
      "Cal.com: the studio diary and booking times.",
      "Vercel: website hosting and Vercel Web Analytics.",
      "Upstash: the database our booking system uses.",
      "Our email providers: Resend sends booking and confirmation emails from the website, and our email inbox provider handles messages to and from our email address.",
    ],
    after: [
      "Some pages show a Google map. If you use it, Google's own privacy policy applies. Messages you send us on Instagram are also covered by Instagram's own terms.",
      "We may also share information if the law requires it.",
      "Some of these providers may store or process data outside the UK. Where they do, we rely on the safeguards they provide for international transfers under UK data protection law.",
    ],
  },
  {
    title: "5. How long we keep it",
    items: [
      "Booking and payment records: as long as we need them for your booking, and then for as long as our legal and accounting obligations require.",
      "Enquiry messages: as long as we need them to deal with your enquiry.",
      "Email sign-up: until you unsubscribe or ask us to remove you.",
      "If you ask us not to contact you, we keep a short note of that so we don't contact you again.",
      "The rt_src cookie expires after 30 days. You can also delete or block cookies in your browser settings.",
    ],
  },
  {
    title: "6. Your rights",
    paragraphs: ["You have the right to:"],
    items: [
      "Access: ask for a copy of the personal data we hold about you.",
      "Correction: ask us to correct data that's wrong or incomplete.",
      "Erasure: ask us to delete your data. We may need to keep some records, such as payment records, for legal or accounting reasons.",
      "Objection: object to us using your data on the basis of legitimate interests. You can object to marketing at any time, and we'll always stop.",
      "In some cases, ask us to restrict how we use your data, or to give it to you in a format you can take elsewhere.",
    ],
    after: [
      `To use any of these rights, email ${SITE.email} or call ${SITE.phoneDisplay}. We'll reply within one month.`,
    ],
  },
  {
    title: "7. How to complain",
    paragraphs: [
      "If you're unhappy with how we've handled your data, please tell us first so we can try to put it right.",
      "You can also complain to the Information Commissioner's Office (ICO), the UK's data protection regulator, at ico.org.uk.",
    ],
  },
  {
    title: "8. Changes to this notice",
    paragraphs: [
      `We'll update this notice if the way we use personal data changes. Last updated: ${LAST_UPDATED}.`,
    ],
  },
];

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 list-none">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[var(--muted-plum)] leading-relaxed">
          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--primary)]" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <div className="bg-[var(--base)]">
      {/* Hero, matching the terms page */}
      <section
        className="relative w-full pt-20 pb-12 overflow-hidden"
        style={{ backgroundColor: "var(--hero-background)" }}
      >
        <div className="absolute inset-0 w-full h-full">
          <GradientBars colors={["var(--primary)", "transparent"]} />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm uppercase tracking-[0.4em] text-[var(--primary)]/80">Privacy</p>
          <h1 className="font-heading text-4xl text-[var(--primary)] sm:text-5xl lg:text-6xl mt-2">
            Privacy notice
          </h1>
          <p className="mt-4 text-sm text-[var(--primary)]/70">Last updated {LAST_UPDATED}</p>
        </div>
      </section>

      <main id="main-content" className="mx-auto max-w-3xl px-4 py-12 pb-20 sm:px-6 lg:px-8">
        <p className="text-lg text-[var(--muted-plum)] leading-relaxed mb-12">
          This notice explains what personal data {SITE.name} collects when you visit our website,
          book the studio or contact us, why we use it, who we share it with, and the rights you have
          under UK data protection law (UK GDPR).
        </p>

        <div className="space-y-12">
          {sections.map((section) => (
            <section
              key={section.title}
              className="border-b border-[var(--accent)]/20 pb-10 last:border-0 last:pb-0"
            >
              <h2 className="font-heading text-2xl font-semibold text-[var(--primary)] mb-4">
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.paragraphs?.map((p) => (
                  <p key={p} className="text-[var(--muted-plum)] leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.items && <Bullets items={section.items} />}
                {section.after?.map((p) => (
                  <p key={p} className="text-[var(--muted-plum)] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-14 pt-8 border-t border-[var(--accent)]/20 text-[var(--muted-plum)]">
          See also our{" "}
          <Link href="/terms" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">
            studio hire terms and conditions
          </Link>
          .
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}

import { FinalCtaSection, SiteFooter } from "@/components/StudioSections";
import { GradientBars } from "@/components/ui/gradient-bars";
import { ADDRESS_ONE_LINE, PRICES, SITE } from "@/lib/site";
import { faqJsonLd, jsonLdString } from "@/lib/schema";

const faqs = [
  {
    question: "What are your opening hours?",
    answer: `We're open 8am to 11pm, 7 days a week. We're closed on Christmas Day.`,
  },
  {
    question: "Where is the studio?",
    answer: `${ADDRESS_ONE_LINE}. It's a short walk from Manor Park station on the Elizabeth line.`,
  },
  {
    question: "Is there parking?",
    answer:
      "There's limited private parking at the studio, plus street parking nearby. Street parking is free after 5pm Monday to Saturday and all day Sunday.",
  },
  {
    question: "How much does it cost to hire the studio?",
    answer: `£${PRICES.hourly} an hour, with a ${PRICES.minimumHours}-hour minimum. Students pay £${PRICES.studentHourly} an hour for personal and course work, with valid student ID. Photo sessions with our photographer start at £${PRICES.sessionsFrom}.`,
  },
  {
    question: "What equipment is included?",
    answer:
      "A white cyclorama, textured and colour backdrops, strobes, continuous LED panels, softboxes, a tethering table, clothing rails and hangers, a steamer, props, stools and a lounge corner. There's also a changing room, a Bluetooth speaker, Wi-Fi and a kitchenette with tea and coffee. It's all included in the price.",
  },
  {
    question: "How big is the studio and how many people can come?",
    answer:
      "The studio is 5m × 5m. Our photo session packages take up to 6 people. For bigger groups on a studio hire, ask us before you book.",
  },
  {
    question: "Can I bring my own photographer and crew?",
    answer:
      "Yes. Hire the studio and run the shoot yourself with your own team, or book a session and our photographer will shoot it for you.",
  },
  {
    question: "How do I book?",
    answer: `Book online: choose studio hire or a session, pick a time and pay your deposit. It takes a few minutes. If you'd rather talk first, email ${SITE.email} or call ${SITE.phoneDisplay}.`,
  },
  {
    question: "What's the deposit and cancellation policy?",
    answer:
      "A 50% non-refundable deposit secures your booking, and the balance is due before your session. If you cancel 48 hours or more before, any balance you've paid is refunded. Cancellations within 48 hours are non-refundable.",
  },
];

export default function FAQPage() {
  return (
    <div className="bg-[var(--base)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(faqs)) }}
      />
      {/* Hero band */}
      <section
        className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
        style={{ backgroundColor: "var(--hero-background)" }}
      >
        <GradientBars colors={["var(--primary)", "transparent"]} />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[var(--primary)]/80">
              FAQ
            </p>
            <h1 className="font-heading text-4xl leading-tight text-[var(--primary)] sm:text-5xl lg:text-6xl">
              Questions about hiring the studio
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-[var(--primary)]/90">
              Opening hours, parking, prices, kit and how booking works at our photo studio in
              Manor Park.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ list */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-2xl border border-[var(--border)] bg-white p-6 sm:p-8"
              >
                <h2 className="font-heading text-xl font-semibold text-[var(--primary)] sm:text-2xl">
                  {faq.question}
                </h2>
                <p className="mt-3 leading-relaxed text-[var(--muted-plum)]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
      <SiteFooter />
    </div>
  );
}

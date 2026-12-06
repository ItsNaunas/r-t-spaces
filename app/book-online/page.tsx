import Link from "next/link";
import { getManualBooking } from "@/lib/manualBookings";
import { SiteFooter } from "@/components/StudioSections";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { BookingSuccessMessage } from "@/components/BookingSuccessMessage";
import { GradientBars } from "@/components/ui/gradient-bars";
import { resolveCheckout } from "@/lib/checkoutOutcome";
import { PriceSummary } from "@/components/PriceSummary";
import { PRICES, SITE } from "@/lib/site";

const bookingPolicies = [
  {
    title: "Booking Confirmation",
    content:
      "We'll confirm your booking within 24 hours via email. For last-minute bookings (within 48 hours), please DM us on Instagram @rtspaces.",
  },
  {
    title: "Cancellation Policy",
    content:
      "The 50% deposit is non-refundable. If you cancel 48 hours or more before your session, any balance you've already paid is refunded in full. Cancellations within 48 hours are non-refundable.",
  },
  {
    title: "Rescheduling",
    content:
      "Rescheduling is free when requested 48 hours or more before your booking. Changes within 48 hours may incur a rescheduling fee.",
  },
  {
    title: "Payment",
    content:
      "A 50% non-refundable deposit is required to secure your booking. The remaining balance is due before your session begins: we'll email you a secure payment link 2 days before.",
  },
  {
    title: "Studio Hours",
    content:
      "The studio is open 8am to 11pm, 7 days a week. We're closed on Christmas Day.",
  },
  {
    title: "Equipment & Setup",
    content:
      "All the listed equipment is included in your booking. Tell us what you're shooting when you book and we'll have the lights and backdrop set up before your start time.",
  },
];

const BALANCE_MESSAGES: Record<string, { title: string; body: string }> = {
  paid: {
    title: "Nothing left to pay",
    body: "Your booking is already paid in full. See you at the studio.",
  },
  invalid: {
    title: "That payment link isn't valid",
    body: "Please use the latest link from your email, or contact us and we'll send a new one.",
  },
  busy: {
    title: "Too many attempts",
    body: "Please wait a few minutes and try your payment link again.",
  },
  error: {
    title: "We couldn't open the payment page",
    body: "Please try your link again in a moment, or contact us and we'll help you pay.",
  },
};

const availabilityInfo = {
  title: "Check availability",
  description:
    "The studio is open 8am to 11pm, 7 days a week. Pick a date in the booking form below to see the free times.",
  currentStatus: "Open for bookings",
  prices: [
    `Studio hire: £${PRICES.hourly} an hour, ${PRICES.minimumHours}-hour minimum`,
    `Students: £${PRICES.studentHourly} an hour, with student ID`,
    `Photo sessions with our photographer: from £${PRICES.sessionsFrom}, Monday to Thursday`,
  ],
};

export default async function BookOnlinePage({
  searchParams,
}: {
  // Next 16 passes search params as a promise; reading it directly is always undefined.
  searchParams: Promise<{ success?: string; cancelled?: string; session_id?: string; balance?: string; booking?: string }>;
}) {
  const params = await searchParams;
  // Finalise the booking here too, so a missed Stripe webhook can't lose it.
  // A booking paid in full by gift voucher never went through Stripe.
  const outcome =
    params?.success !== "true"
      ? null
      : params.booking
        ? (await getManualBooking(params.booking).catch(() => null))?.via === "voucher"
          ? "confirmed"
          : "processing"
        : await resolveCheckout(params.session_id);
  return (
    <div className="bg-[var(--base)]">
      {/* Hero band */}
      <section
        className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
        style={{ backgroundColor: "var(--hero-background)" }}
      >
        <GradientBars colors={["var(--primary)", "transparent"]} />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[var(--primary)]/80">
              Book Online
            </p>
            <h1 className="font-heading text-4xl leading-tight text-[var(--primary)] sm:text-5xl lg:text-6xl">
              Book the studio in Manor Park
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-[var(--primary)]/90">
              Choose studio hire or a photo session, pick a time and pay your deposit.
              We&apos;ll confirm everything by email.
            </p>
            <PriceSummary className="mt-6 max-w-xl" />
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl space-y-12 px-4 pb-16 pt-12 sm:space-y-16 sm:px-6 lg:px-8">
        {/* Success Message */}
        {outcome && <BookingSuccessMessage outcome={outcome} />}

        {/* Returned from a balance payment link */}
        {params?.balance && BALANCE_MESSAGES[params.balance] && (
          <div className="rounded-2xl border border-[var(--primary)]/20 bg-[var(--primary)]/5 p-6 text-[var(--primary)]">
            <p className="font-semibold">{BALANCE_MESSAGES[params.balance].title}</p>
            <p className="text-sm mt-2">{BALANCE_MESSAGES[params.balance].body}</p>
          </div>
        )}

        {/* Cancel Message */}
        {params?.cancelled === "true" && (
          <div className="rounded-2xl border border-[var(--primary)]/20 bg-[var(--primary)]/5 p-6 text-[var(--primary)]">
            <p className="font-semibold">Booking Cancelled</p>
            <p className="text-sm mt-2">
              Your booking was not completed. You can try again or contact us directly.
            </p>
          </div>
        )}

        {/* Availability Section */}
        <section className="border border-[var(--accent)]/20 bg-[var(--accent)]/5 p-6 lg:p-8 rounded-2xl">
          <h2 className="font-heading text-2xl text-[var(--primary)] mb-4">
            {availabilityInfo.title}
          </h2>
          <p className="text-[var(--muted-plum)] mb-6">
            {availabilityInfo.description}
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted-plum)] mb-2">
                Current Status
              </p>
              <p className="text-lg font-semibold text-[var(--primary)]">
                {availabilityInfo.currentStatus}
              </p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted-plum)] mb-2">
                Prices
              </p>
              <ul className="space-y-1 text-[var(--muted-plum)]">
                {availabilityInfo.prices.map((time, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <svg
                      className="h-4 w-4 text-[var(--primary)] mt-1 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>{time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Booking Wizard */}
        <section className="space-y-8">
          <div className="h-[80vh] min-h-[640px] overflow-hidden rounded-2xl border-2 border-[var(--primary)]/30 bg-white shadow-lg">
            <BookingWizard />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Quick Contact */}
            <div className="border border-[var(--accent)]/20 p-6 space-y-4 rounded-2xl">
              <h3 className="font-heading text-xl text-[var(--primary)]">
                Questions before you book?
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted-plum)]">
                    Phone
                  </p>
                  <a
                    href={SITE.phoneHref}
                    className="text-base text-[var(--primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted-plum)]">
                    Email
                  </p>
                  <a
                    href="mailto:enquires@rtspaces.co.uk"
                    className="text-base text-[var(--primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    enquires@rtspaces.co.uk
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted-plum)]">
                    Instagram
                  </p>
                  <a
                    href="https://www.instagram.com/rtspaces/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-[var(--primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    @rtspaces
                  </a>
                </div>
              </div>
            </div>

            {/* Studio Hours */}
            <div className="border border-[var(--accent)]/20 p-6 rounded-2xl">
              <h3 className="font-heading text-xl text-[var(--primary)] mb-4">
                Studio Hours
              </h3>
              <div className="space-y-2 text-[var(--muted-plum)]">
                <p className="flex justify-between">
                  <span>Monday to Sunday</span>
                  <span className="font-semibold">8am–11pm</span>
                </p>
                <p className="text-sm text-[var(--muted-plum)]">
                  {SITE.hours.closedNote}. {SITE.address.unit}, {SITE.address.street},{" "}
                  {SITE.address.area}, {SITE.address.city} {SITE.address.postcode}.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Policies Section */}
        <section className="space-y-6 border-t border-[var(--accent)]/20 pt-12">
          <div>
            <h2 className="font-heading text-3xl text-[var(--primary)] mb-4">
              Booking Policies
            </h2>
            <p className="text-[var(--muted-plum)]">
              A summary of the essentials is below. Please review our full{" "}
              <Link
                href="/terms"
                className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
              >
                terms &amp; conditions
              </Link>{" "}
              before submitting your request.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bookingPolicies.map((policy) => (
              <article
                key={policy.title}
                className="border border-[var(--accent)]/20 p-6 space-y-3 rounded-2xl"
              >
                <h3 className="font-heading text-xl text-[var(--primary)]">
                  {policy.title}
                </h3>
                <p className="text-sm text-[var(--muted-plum)] leading-relaxed">
                  {policy.content}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center space-y-6 border-t border-[var(--accent)]/20 pt-12">
          <h2 className="font-heading text-3xl text-[var(--primary)]">
            Rather talk to us?
          </h2>
          <p className="text-lg text-[var(--muted-plum)] max-w-2xl mx-auto">
            Use the booking form above, or call or message us and we&apos;ll help you
            find a time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={SITE.phoneHref}
              className="btn-primary"
            >
              Call {SITE.phoneDisplay}
            </a>
            <a
              href="https://www.instagram.com/rtspaces/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              DM on Instagram
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}



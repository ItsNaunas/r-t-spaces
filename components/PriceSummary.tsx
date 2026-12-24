"use client";

import { usePromotion } from "@/components/usePromotion";
import { formatPromoEnd } from "@/lib/promotion";
import { PRICES } from "@/lib/site";

/**
 * Headline prices, so visitors see what it costs without opening the booking
 * form. Normal prices come from lib/pricing; the special offer line only shows
 * while the offer is live, with prices from /api/promotion (the same source
 * checkout charges from).
 */
export function PriceSummary({
  tone = "light",
  className = "",
}: {
  /** "light" for cream/white backgrounds, "dark" for plum. */
  tone?: "light" | "dark";
  className?: string;
}) {
  const promo = usePromotion();
  const ends = formatPromoEnd(promo?.endsAt ?? null);

  const rows = [
    { label: "Studio hire", value: `£${PRICES.hourly}/hr`, note: `${PRICES.minimumHours}-hour minimum` },
    { label: "Students", value: `£${PRICES.studentHourly}/hr`, note: "With student ID" },
    { label: "Photo sessions", value: `From £${PRICES.sessionsFrom}`, note: "Mon to Thu" },
  ];

  const card =
    tone === "dark"
      ? "border-white/25 bg-white/5 text-white"
      : "border-[var(--primary)]/20 bg-white text-[var(--primary)]";
  const muted = tone === "dark" ? "text-white/70" : "text-[var(--muted-plum)]";

  return (
    <div className={className}>
      {promo && (
        <p className="mb-3 rounded-xl bg-red-700 px-4 py-2.5 text-sm leading-snug text-white">
          <span className="font-semibold">Special offer{ends ? `, ends ${ends}` : ""}.</span> 4 hours:
          £{promo.halfDay.weekday} on weekdays, £{promo.halfDay.weekend} at weekends. 8 hours:
          £{promo.fullDay.weekday} on weekdays, £{promo.fullDay.weekend} at weekends.
        </p>
      )}
      {promo && <p className={`mb-2 text-sm ${muted}`}>Standard prices, for anything outside the offer:</p>}
      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        {rows.map((row) => (
          <div key={row.label} className={`rounded-xl border px-3 py-3 ${card}`}>
            <dt className={`text-[10px] font-semibold uppercase tracking-[0.12em] sm:text-xs ${muted}`}>
              {row.label}
            </dt>
            <dd className="mt-1 font-heading text-lg font-bold leading-tight sm:text-2xl">{row.value}</dd>
            <dd className={`mt-0.5 text-[11px] sm:text-xs ${muted}`}>{row.note}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

"use client";

import { usePromotion } from "@/components/usePromotion";
import { formatPromoEnd } from "@/lib/promotion";

/**
 * One line explaining how the special offer sits beside the hourly rate. For
 * anywhere that quotes the hourly price. Shows nothing once the offer ends.
 */
export function OfferNote({ className = "" }: { className?: string }) {
  const promo = usePromotion();
  if (!promo) return null;
  const ends = formatPromoEnd(promo.endsAt);
  return (
    <p className={`font-semibold text-red-700 ${className}`}>
      Special offer{ends ? `, ends ${ends}` : ""}: 4 hours from £
      {Math.min(promo.halfDay.weekday, promo.halfDay.weekend)}, 8 hours from £
      {Math.min(promo.fullDay.weekday, promo.fullDay.weekend)}.
    </p>
  );
}

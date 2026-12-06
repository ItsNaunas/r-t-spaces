"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { track } from "@vercel/analytics";
import { useBooking } from "./BookingProvider";

type Offer = "hire" | "session";

/**
 * A real link to /book-online, so search engines and people opening it in a
 * new tab reach the booking page. A plain click opens the booking drawer on
 * the current page instead, as the site's buttons always have.
 */
export function BookOnlineLink({
  children,
  className,
  style,
  offer,
  location,
  ariaLabel,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  offer?: Offer;
  /** Where the link sits, for the click event in Vercel Analytics. */
  location?: string;
  ariaLabel?: string;
  /** Runs on every click, e.g. to close a menu. */
  onClick?: () => void;
}) {
  const { openBooking } = useBooking();
  return (
    <Link
      href="/book-online"
      prefetch={false}
      className={className ?? "btn-primary"}
      style={style}
      aria-label={ariaLabel}
      onClick={(e) => {
        onClick?.();
        // Let new-tab and modified clicks go to the page as normal.
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
          return;
        }
        e.preventDefault();
        track("book_cta_click", { location: location ?? "unknown" });
        openBooking(offer ? { offer } : undefined);
      }}
    >
      {children}
    </Link>
  );
}

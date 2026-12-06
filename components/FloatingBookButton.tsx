"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { BookOnlineLink } from "@/components/booking/BookOnlineLink";
import { usePromotion } from "@/components/usePromotion";
import { formatPromoEnd, promoFromPrice } from "@/lib/promotion";
import { PRICES } from "@/lib/site";

/**
 * Sticky "Check availability" bar. Always visible on phones (most visitors
 * arrive from Instagram on mobile); on larger screens it appears once the
 * visitor scrolls past the header's own "Book Online" button.
 */
export function FloatingBookButton() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const promo = usePromotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // The booking page has the booking form built in.
  if (pathname === "/book-online") return null;

  // Kept short so it fits beside the button on a 375px-wide phone.
  const ends = formatPromoEnd(promo?.endsAt ?? null);
  const headline = promo ? `Offer: from £${promoFromPrice(promo)}` : `From £${PRICES.hourly}/hr`;
  const subline = promo && ends ? `Ends ${ends}` : "Open 8am–11pm daily";

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "md:opacity-100 md:translate-y-0"
          : "md:opacity-0 md:translate-y-full md:pointer-events-none"
      }`}
      style={{
        paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))",
        paddingLeft: "calc(0.75rem + env(safe-area-inset-left, 0px))",
        paddingRight: "calc(0.75rem + env(safe-area-inset-right, 0px))",
      }}
    >
      <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-full bg-white/95 py-1.5 pl-5 pr-1.5 shadow-lg ring-1 ring-[var(--primary)]/15 backdrop-blur">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-semibold text-[var(--primary)]">{headline}</p>
          <p className="truncate text-xs text-[var(--muted-plum)]">{subline}</p>
        </div>
        <BookOnlineLink
          offer="hire"
          location="sticky_bar"
          ariaLabel="Check availability and book online"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--primary)]/90"
        >
          <svg className="hidden h-4 w-4 min-[400px]:block" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          Check availability
        </BookOnlineLink>
      </div>
    </div>
  );
}

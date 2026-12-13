"use client";

import Image from "next/image";
import Link from "next/link";
import { BookNowButton } from "@/components/booking/BookNowButton";
import { OfferNote } from "@/components/OfferNote";
import { PRICES } from "@/lib/site";

// Facts only. The old "200+ creators" and "4.9/5" figures had no source.
const studioStats = [
  { value: "5m × 5m", label: "Floor space" },
  { value: `£${PRICES.hourly}/hr`, label: "Standard hire" },
  { value: "8am–11pm", label: "Open 7 days" },
  { value: "Included", label: "Lights & backdrops" },
  { value: "E12 6BT", label: "Manor Park" },
  { value: "Elizabeth line", label: "Manor Park station" },
];

/**
 * Plum stats strip — sits directly below the hero for an immediate
 * brand-colour break and the key facts at a glance.
 */
export function StatsStrip() {
  return (
    <section className="bg-[var(--primary)] py-10 text-white sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {studioStats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-heading text-2xl font-bold sm:text-3xl lg:text-4xl">{s.value}</p>
              <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * The two-offer fork — mirrors how the booking wizard splits Hire vs Session,
 * so a visitor immediately sees which path is theirs.
 */
export function OfferForkSection() {
  return (
    <section className="bg-[var(--secondary)] py-16 md:py-24 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 md:mb-14">
          <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-[var(--gold-text)] mb-4">
            Two ways to book
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[var(--primary)]">
            Hire the studio or book a shoot
          </h2>
          <p className="mt-4 text-lg text-[var(--muted-plum)]">
            Run the shoot yourself, or have our photographer shoot it for you. Both book
            online in a few minutes.
          </p>
        </div>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2">
          {/* Hire the studio */}
          <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/assets/studios/4a6224d3-5683-4361-bef8-5b3b1ab5be56.jpg"
                alt="The studio set up for a shoot, with lights and backdrop ready"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold-text)] mb-2">
                £{PRICES.hourly} an hour · students £{PRICES.studentHourly}
              </p>
              <h3 className="font-heading text-2xl font-bold text-[var(--primary)]">
                Hire the studio
              </h3>
              <OfferNote className="mt-3 text-sm" />
              <p className="mt-3 flex-1 leading-relaxed text-[var(--muted-plum)]">
                The whole 5m × 5m studio to yourself, with the lights, backdrops and changing
                room included. Bring your own photographer or shoot it yourself.{" "}
                Hourly bookings have a {PRICES.minimumHours}-hour minimum.
              </p>
              <BookNowButton offer="hire" className="btn-primary mt-6 self-start">
                Check availability
              </BookNowButton>
            </div>
          </article>

          {/* Book a session */}
          <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/assets/studios/IMG_7857.JPG"
                alt="A photo session in the studio"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold-text)] mb-2">
                From £{PRICES.sessionsFrom} · Monday to Thursday
              </p>
              <h3 className="font-heading text-2xl font-bold text-[var(--primary)]">
                Book a photo session
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-[var(--muted-plum)]">
                Our photographer shoots it for you and you get edited images afterwards.
                Portraits, couples, families and personal branding. Sessions run from 2 to 4
                hours, for up to 6 people.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <BookNowButton offer="session" className="btn-primary">
                  Book a session
                </BookNowButton>
                <Link
                  href="/services#pricing-package"
                  className="text-sm font-semibold text-[var(--primary)] underline underline-offset-4"
                >
                  Compare sessions
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

const useCases = [
  {
    title: "Clothing brands and e-commerce",
    detail:
      "A white cyclorama for clean product and model shots, plus clothing rails, a steamer and a changing room for lookbooks.",
    href: "/clothing-brand-photoshoot-studio",
    link: "Studio hire for clothing brands",
  },
  {
    title: "Content creators",
    detail:
      "Continuous LED panels, colour backdrops, a lounge corner and Wi-Fi for reels, YouTube videos and brand content.",
    href: "/content-creator-studio-east-london",
    link: "Studio hire for content creators",
  },
  {
    title: "Photographers",
    detail:
      "Bring your clients for headshots and portraits. Strobes, softboxes and a tethering table are ready when you arrive.",
    href: "/equipment",
    link: "See the equipment",
  },
  {
    title: "Getting here",
    detail:
      "On Romford Road in Manor Park, E12. A short walk from Manor Park station on the Elizabeth line, with limited parking at the studio.",
    href: "/photo-studio-hire-manor-park",
    link: "Directions and parking",
  },
];

/**
 * Who the studio suits, with links to the matching landing pages.
 */
export function UseCasesSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 md:mb-14">
          <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-[var(--gold-text)] mb-4">
            Who books the studio
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[var(--primary)]">
            Built for brand, product and portrait shoots
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((item) => (
            <article key={item.title} className="flex flex-col border-t-2 border-[var(--primary)]/15 pt-6">
              <h3 className="font-heading text-xl font-bold text-[var(--primary)]">{item.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-[var(--muted-plum)]">{item.detail}</p>
              <Link
                href={item.href}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] underline underline-offset-4"
              >
                {item.link}
                <span aria-hidden>→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const galleryShots = [
  "/assets/studios/919177f2-e71e-4881-90d0-b0eef3b4ccfc.jpg",
  "/assets/studios/3f4d65d6-7a25-44cc-a4f4-a1ded7995f3a.jpg",
  "/assets/studios/09221174-0c46-4aa0-92c0-ee51b9af5ca4.jpg",
  "/assets/studios/IMG_7856.JPG",
  "/assets/studios/IMG_7858.JPG",
  "/assets/studios/IMG_7860.JPG",
  "/assets/studios/IMG_7857.JPG",
  "/assets/studios/4a6224d3-5683-4361-bef8-5b3b1ab5be56.jpg",
];

/**
 * Gallery teaser — show the space on the homepage, not only on /gallery.
 */
export function GalleryTeaserSection() {
  return (
    <section className="bg-[var(--primary)] py-16 md:py-24 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.4em] text-[var(--accent-gold)]">
              The space
            </p>
            <h2 className="font-heading text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Inside the studio
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/80 transition hover:text-white"
          >
            See the gallery
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {galleryShots.map((src) => (
            <div key={src} className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={src}
                alt="Inside RT Spaces Photography Studio, Manor Park"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

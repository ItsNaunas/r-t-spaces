"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useScrollAnimation } from "@/lib/useScrollAnimation";
import { GradientBars } from "@/components/ui/gradient-bars";
import { BookNowButton } from "@/components/booking/BookNowButton";
import { BookOnlineLink } from "@/components/booking/BookOnlineLink";
import { ADDRESS_ONE_LINE, LANDING_PAGES, PRICES, SITE } from "@/lib/site";

export function FinalCtaSection() {
  return (
    <section className="grid gap-6 bg-[var(--primary)] px-6 py-12 text-white sm:px-8 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <p className="text-sm uppercase tracking-[0.5em] text-white/80">
          Open 8am–11pm, 7 days
        </p>
        <h3 className="mt-4 font-heading text-4xl text-white">
          Book the studio for your <span className="text-[var(--accent-gold)]">next</span> shoot
        </h3>
        <p className="mt-3 text-white/80">
          From £{PRICES.hourly} an hour. Lights, backdrops and the changing room are included.
        </p>
      </div>
      <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-end">
        <BookOnlineLink className="btn-cta text-center" offer="hire" location="final_cta">
          Check availability
        </BookOnlineLink>
        <Link
          href="/#contact"
          className="inline-flex items-center justify-center rounded-full border border-white px-6 py-3.5 text-sm font-medium text-white transition hover:bg-white hover:text-[var(--primary)]"
        >
          Contact us
        </Link>
      </div>
    </section>
  );
}

export function StudioHeroStats() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Studio images for rotation
  const rotatingImages = [
    "/assets/studios/IMG_7854.JPG",
    "/assets/studios/919177f2-e71e-4881-90d0-b0eef3b4ccfc.jpg",
    "/assets/studios/c66dafbf-5a57-4d92-bce9-67dd277a70b9.jpg",
    "/assets/home/IMG_7808.JPG",
    "/assets/equipment/f8c6e9ae-3bde-4eb0-a641-4d937ede8ef1.jpg",
  ];

  // Auto-rotate images every 4 seconds (paused for reduced-motion users)
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % rotatingImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [rotatingImages.length]);

  return (
    <section 
      className="bg-white py-12 sm:py-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8 lg:mb-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12 items-start">
            {/* Left: Title */}
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--primary)] leading-tight mb-4">
                Set up before you arrive
              </h2>
            </div>

            {/* Right: Description */}
            <div className="flex flex-col justify-center">
              <p className="text-base sm:text-lg text-[var(--muted-plum)] leading-relaxed">
                A 5m × 5m studio on Romford Road in Manor Park, East London. It has a white
                cyclorama, textured and colour backdrops, strobes, LED panels and softboxes.
                Clothing brands, photographers and content creators use it for lookbooks,
                product shots, portraits and video.
              </p>
            </div>
          </div>
        </div>

        {/* Large Hero Image with Rotation and CTA Overlay */}
        <div className="group relative aspect-[16/9] lg:aspect-[21/9] cursor-pointer">
          <div className="relative w-full h-full">
            {/* Photo Frame Effect - Purple frame */}
            <div className="relative w-full h-full bg-[var(--primary)] shadow-2xl overflow-hidden rounded-2xl border-2" style={{ borderColor: 'var(--primary)' }}>
              {rotatingImages.map((src, index) => (
                <div
                  key={src}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentImageIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Inside the RT Spaces studio in Manor Park, photo ${index + 1}`}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority={index === 0}
                    quality={90}
                  />
                </div>
              ))}
            </div>
          </div>
          
          {/* Overlay with CTAs - Visible on mobile, enhanced on hover */}
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/0 md:bg-black/0 md:group-hover:bg-black/40 transition-all duration-500">
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 px-4 sm:px-6 opacity-0 md:opacity-0 md:group-hover:opacity-100 md:translate-y-4 md:group-hover:translate-y-0 transition-all duration-500">
              <BookNowButton
                className="btn-primary group/btn whitespace-nowrap"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="flex items-center gap-2">
                  Check availability
                  <svg
                    className="w-5 h-5 transition-transform group-hover/btn:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </BookNowButton>
              <Link
                href="/studio"
                className="group/btn whitespace-nowrap rounded-full border border-white bg-transparent text-white hover:bg-white hover:text-[var(--primary)] transition-all duration-300 inline-flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4 font-medium text-sm tracking-[0.05em]"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="flex items-center gap-2">
                  See the studio
                  <svg 
                    className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
          
          {/* Mobile: Subtle bottom overlay with CTA - Always visible on mobile */}
          <div className="absolute bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-black/60 via-black/40 to-transparent p-4 sm:p-6 md:hidden">
            <div className="flex flex-col gap-3">
              <BookNowButton
                className="btn-primary group/btn w-full text-center"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="flex items-center justify-center gap-2">
                  Check availability
                  <svg
                    className="w-5 h-5 transition-transform group-hover/btn:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </BookNowButton>
              <Link 
                href="/studio"
                className="group/btn w-full text-center rounded-full border border-white bg-transparent text-white hover:bg-white hover:text-[var(--primary)] transition-all duration-300 inline-flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4 font-medium text-sm tracking-[0.05em]"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="flex items-center justify-center gap-2">
                  See the studio
                  <svg 
                    className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Choose hire or a session",
      description:
        "Hire the studio by the hour, or book a photo session with our photographer. Every booking includes the lights and backdrops.",
    },
    {
      number: "02",
      title: "Pick a time and pay the deposit",
      description:
        "Choose a free slot and pay a deposit online to secure it. The balance is due before your session, and we email you a payment link 2 days before.",
    },
    {
      number: "03",
      title: "Arrive and shoot",
      description:
        "Send us your mood board or shot list and we'll set up the lights and backdrop before your start time, so you're not paying to set up.",
    },
  ];

  return (
    <section className="bg-[var(--secondary)] py-16 md:py-24 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 md:mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-[var(--gold-text)] mb-4">
            How it works
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[var(--primary)]">
            Book in three steps
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step) => (
            <div key={step.number} className="border-t-2 border-[var(--primary)]/15 pt-6">
              <p className="font-heading text-6xl sm:text-7xl font-bold leading-none text-[var(--primary)]/15 mb-5">
                {step.number}
              </p>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[var(--primary)] mb-3">
                {step.title}
              </h3>
              <p className="leading-relaxed text-[var(--muted-plum)]">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <BookOnlineLink className="btn-primary" location="how_it_works">
            Check availability
          </BookOnlineLink>
        </div>
      </div>
    </section>
  );
}

// TestimonialSection (stock photos and invented quotes) was removed in Dec 2026.
// Add real Google reviews here once there are enough to show.

export function AboutUsSection() {
  const { ref, isVisible } = useScrollAnimation();

  const highlights = [
    {
      label: "White cyclorama and backdrops",
      detail: "A white cyclorama for clean shots, plus textured and colour backdrops and a lounge corner.",
    },
    {
      label: "Kit included",
      detail: "Strobes, LED panels, softboxes, a tethering table, rails and a steamer, at no extra cost.",
    },
    {
      label: "Long opening hours",
      detail: "Open 8am to 11pm, 7 days a week, so evening and weekend shoots are easy to fit in.",
    },
  ];

  return (
    <section 
      ref={ref}
      className={`py-16 md:py-24 lg:py-32 bg-white transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.4em] text-[var(--muted-plum)]">
                About us
              </p>
              <h2 className="font-heading text-4xl leading-tight text-[var(--primary)] lg:text-5xl">
                A private photo studio in Manor Park, East London
              </h2>
              <p className="text-lg text-[var(--muted-plum)] leading-relaxed">
                Founded by Rose &amp; Teddy, RT Spaces Photography Studio is a 5m × 5m
                studio kitted out for photo and video shoots. The whole studio is yours for
                your booking. Tell us what you&apos;re shooting and we&apos;ll have the lights
                and backdrop ready when you walk in.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="space-y-4 pt-4">
              {highlights.map((highlight) => (
                <div key={highlight.label} className="flex gap-4 border-t border-[var(--lavender)] pt-6">
                  <div className="flex-shrink-0 mt-1 text-[var(--gold-text)]">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--primary)] mb-1">{highlight.label}</p>
                    <p className="text-sm text-[var(--muted-plum)] leading-relaxed">{highlight.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <BookNowButton offer="session" className="btn-primary inline-flex mt-6">
              Book a photo session
            </BookNowButton>
          </div>

          {/* Right: Image with Photo Frame */}
          <div className="relative group">
            <div className="relative aspect-[4/3]">
              {/* Photo Frame Effect - Purple frame matching other sections */}
              <div className="relative w-full h-full bg-[var(--primary)] shadow-2xl overflow-hidden rounded-2xl border-2 transition-transform duration-500 group-hover:scale-[1.02]" style={{ borderColor: 'var(--primary)' }}>
                <Image
                  src="/assets/studios/c66dafbf-5a57-4d92-bce9-67dd277a70b9.jpg"
                  alt="The studio at RT Spaces Photography Studio, Manor Park"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  quality={85}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation();
  const { ref: infoRef, isVisible: infoVisible } = useScrollAnimation();

  const contactDetails = [
    { 
      label: "Email",
      value: SITE.email,
      href: `mailto:${SITE.email}`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    { 
      label: "Instagram",
      value: SITE.instagramHandle,
      href: SITE.instagramUrl,
      external: true,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
    },
    { 
      label: "Phone",
      value: SITE.phoneDisplay,
      href: SITE.phoneHref,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
  ];

  const openingHours = [
    { day: "Monday to Sunday", hours: "8am–11pm" },
  ];

  return (
    <section id="contact" className="relative py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div 
          ref={headerRef}
          className={`mb-12 sm:mb-16 transition-all duration-700 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.4em] text-[var(--muted-plum)] mb-4">
            Contact
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-[var(--primary)] leading-tight mb-6">
            Get in touch
          </h2>
          <p className="text-lg sm:text-xl text-[var(--muted-plum)] leading-relaxed max-w-3xl">
            Questions about the studio, the kit or a shoot you&apos;re planning? Call,
            email or message us on Instagram.
          </p>
        </div>

        <div className="grid gap-8 lg:gap-12 lg:grid-cols-[1.2fr_1fr]">
          {/* Left Column - Contact Form */}
          <div 
            ref={formRef}
            className={`transition-all duration-700 delay-100 ${
              formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-white p-6 sm:p-8 lg:p-10 shadow-lg border-2 border-[var(--primary)]/40">
              <p className="text-sm uppercase tracking-[0.4em] text-[var(--muted-plum)] mb-3">
                Ready to book?
              </p>
              <h3 className="font-heading text-3xl sm:text-4xl text-[var(--primary)] leading-tight">
                Book online in a few minutes
              </h3>
              <p className="text-base sm:text-lg text-[var(--muted-plum)] mt-4 leading-relaxed">
                Choose studio hire or a photo session, pick a time and pay your deposit.
                We confirm everything by email. If you&apos;d rather talk first, call or
                message us.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <BookOnlineLink className="btn-primary text-center" location="contact_section">
                  Check availability and book
                </BookOnlineLink>
                <a href={`mailto:${SITE.email}`} className="btn-secondary text-center">
                  Email us
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Information */}
          <div 
            ref={infoRef}
            className={`space-y-6 transition-all duration-700 delay-200 ${
              infoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Contact Details Cards */}
            <div className="space-y-4">
              {contactDetails.map((detail) => (
                <a
                  key={detail.label}
                  href={detail.href}
                  target={detail.external ? "_blank" : undefined}
                  rel={detail.external ? "noopener noreferrer" : undefined}
                  className="group block bg-white p-5 sm:p-6 border-2 border-[var(--primary)]/40 hover:border-[var(--primary)]/70 transition-all duration-300 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[var(--primary)]/10 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white transition-colors duration-300">
                      {detail.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted-plum)] mb-1.5">
                        {detail.label}
                      </p>
                      <p className="text-base sm:text-lg font-medium text-[var(--primary)] group-hover:text-[var(--gold-text)] transition-colors normal-case break-words">
                        {detail.value}
                      </p>
                    </div>
                    <svg 
                      className="w-5 h-5 text-[var(--muted-plum)] group-hover:text-[var(--primary)] transition-colors flex-shrink-0 mt-1" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>

            {/* Opening Hours Card */}
            <div className="bg-white p-6 sm:p-7 border-2 border-[var(--primary)]/40">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 flex items-center justify-center bg-[var(--accent-gold)]/10 text-[var(--accent-gold)]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-sm uppercase tracking-[0.4em] text-[var(--muted-plum)]">
                  Opening Hours
                </p>
              </div>
              <div className="space-y-3">
                {openingHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center pb-3 border-b border-[var(--primary)]/20 last:border-0">
                    <span className="text-base sm:text-lg text-[var(--primary)] font-semibold">
                      {schedule.day}
                    </span>
                    <span className="text-base sm:text-lg text-[var(--muted-plum)]">
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-[var(--muted-plum)] mt-5">
                {SITE.hours.closedNote}.
              </p>
            </div>

            {/* Location Card */}
            <div className="bg-white p-6 sm:p-7 border-2 border-[var(--primary)]/40">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 flex items-center justify-center bg-[var(--primary)]/10 text-[var(--primary)]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p className="text-sm uppercase tracking-[0.4em] text-[var(--muted-plum)]">
                  Visit us
                </p>
              </div>
              <p className="text-base sm:text-lg font-semibold text-[var(--primary)] mb-2">
                {SITE.address.unit}, {SITE.address.street}
              </p>
              <p className="text-base sm:text-lg font-semibold text-[var(--primary)] mb-3">
                {SITE.address.area}, {SITE.address.city} {SITE.address.postcode}
              </p>
              <p className="text-sm text-[var(--muted-plum)] mb-4 leading-relaxed">
                A short walk from Manor Park station on the Elizabeth line. Limited private
                parking at the studio, plus street parking nearby. Street parking is free
                after 5pm Monday to Saturday and all day Sunday.
              </p>

              {/* Map of the studio's address */}
              <div className="relative w-full h-56 sm:h-64 overflow-hidden border-2 border-[var(--primary)]/30 mb-4">
                <iframe
                  src={SITE.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of ${ADDRESS_ONE_LINE}`}
                  className="absolute inset-0"
                />
              </div>
              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] hover:text-[var(--gold-text)] transition-colors group"
              >
                Open in Google Maps
                <svg 
                  className="w-4 h-4 transition-transform group-hover:translate-x-1" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StudioFeaturesSection() {
  const features = [
    {
      label: "Lighting",
      detail: "Strobes with a range of modifiers, continuous LED panels for video and reels, softboxes for soft, even light, and reflectors and diffusers to shape it.",
    },
    {
      label: "Backdrops",
      detail: "A white cyclorama, a textured grey backdrop and colour paper rolls, plus props, stools and a lounge corner.",
    },
    {
      label: "Studio kit and comfort",
      detail: "A tethering table, clothing rails and hangers, a steamer, a changing room, a Bluetooth speaker, Wi-Fi and a kitchenette with free tea and coffee.",
    },
  ];

  return (
    <section 
      className="pt-16 md:pt-24 lg:pt-32 pb-16 md:pb-24 lg:pb-32 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block - Left Aligned */}
        <div className="mb-12 md:mb-16">
          <p className="text-sm uppercase tracking-wider mb-3 text-[var(--muted-plum)]">
            • No extra charge
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[var(--primary)]">
            What&apos;s included when you hire the studio
          </h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Large Editorial Image with Card Style */}
          <div className="relative">
            <div 
              className="relative aspect-[4/3] "
            >
              {/* Photo Frame Effect - Purple frame */}
              <div className="relative w-full h-full bg-[var(--primary)] shadow-2xl overflow-hidden rounded-2xl border-2" style={{ borderColor: 'var(--primary)' }}>
                <Image
                  src="/assets/equipment/13bad677-2b14-47e9-9797-3bd7cd6b030a.jpg"
                  alt="Studio lighting and the tethering table set up for a shoot"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  loading="lazy"
                  quality={90}
                />
              </div>
            </div>
          </div>

          {/* Right Column - Numbered List with Larger Text */}
          <div className="flex flex-col">
            <div className="grid gap-12 mb-8">
              {features.map((feature, index) => (
                <div
                  key={feature.label}
                  className="flex gap-6 border-t border-[var(--lavender)] pt-12"
                >
                  <div className="text-base font-semibold text-[var(--muted-plum)]">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-[var(--primary)] mb-2">{feature.label}</p>
                    <p className="text-base text-[var(--muted-plum)] leading-relaxed">{feature.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* CTAs */}
            <div className="flex flex-col gap-4 mt-4">
              <BookOnlineLink
                className="btn-primary w-full text-center"
                location="whats_included"
                style={{
                  boxShadow: '0 4px 16px rgba(61, 35, 80, 0.2), 0 2px 8px rgba(61, 35, 80, 0.1)',
                }}
              >
                Check availability
              </BookOnlineLink>
              <Link
                href="/equipment"
                className="btn-secondary w-full text-center"
                style={{
                  boxShadow: '0 2px 12px rgba(61, 35, 80, 0.12), 0 1px 4px rgba(61, 35, 80, 0.08)',
                }}
              >
                See the full equipment list
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EmailSubscriptionSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Subscription failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      className="relative px-4 py-16 sm:py-24 lg:py-32 sm:px-6 lg:px-8 overflow-hidden"
      style={{ backgroundColor: 'var(--hero-background)' }}
    >
      {/* Gradient Bars Background */}
      <GradientBars colors={['var(--primary)', 'transparent']} />
      
      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--primary)] mb-8">
          Hear about offers <span className="font-heading">first</span>
        </h2>
        <p className="text-xl text-[var(--primary)] mb-16 leading-relaxed max-w-2xl mx-auto">
          Leave your email and we&apos;ll let you know about studio offers, free dates and
          news from RT Spaces.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 sm:flex-row max-w-2xl mx-auto">
          <div className="flex-1 relative">
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Your email address"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              required
              disabled={isSubmitting}
              className={`w-full rounded-xl border border-white/30 bg-white/95 backdrop-blur-sm px-6 py-5 text-lg text-[var(--primary)] placeholder:text-[var(--primary)]/70 transition-colors focus:outline-none focus:border-white focus:bg-white ${
                status === "error"
                  ? "border-red-500 focus:border-red-500"
                  : status === "success"
                  ? "border-green-500 focus:border-green-500"
                  : ""
              } ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
              aria-invalid={status === "error"}
              aria-describedby={status === "error" ? "email-error" : undefined}
            />
            {status === "error" && (
              <p id="email-error" className="absolute -bottom-6 left-0 text-sm text-red-500 mt-1">
                Please enter a valid email address
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting || !email}
            className="btn-primary whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Signing up..." : status === "success" ? "Signed up" : "Sign up"}
          </button>
        </form>
        {status === "success" && (
          <div className="mt-8 rounded-xl p-6 border border-white/30 bg-white/95 backdrop-blur-sm">
            <p className="text-lg text-[var(--primary)]">Thanks, you&apos;re on the list.</p>
          </div>
        )}
        <p className="mt-10 text-sm text-[var(--primary)]/80">
          You can ask us to remove you at any time. See our{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            privacy notice
          </Link>{" "}
          for how we use your email.
        </p>
      </div>
    </section>
  );
}

const INSTAGRAM_ICON_PATH =
  "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z";

const footerLink = "block text-white/80 hover:text-white transition";

export function SiteFooter() {
  return (
    <footer>
      {/* Top strip - deep plum */}
      <div className="bg-[var(--primary)] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Brand */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">{SITE.name}</h3>
              <p className="text-base text-white/80 leading-relaxed">
                Photo studio hire in Manor Park, East London. Open {SITE.hours.label}.
              </p>
              <Link
                href={SITE.instagramUrl}
                className="inline-flex items-center gap-2 text-white/80 hover:text-white transition"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RT Spaces on Instagram"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={INSTAGRAM_ICON_PATH} />
                </svg>
                <span>{SITE.instagramHandle}</span>
              </Link>
            </div>

            {/* Column 2: Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Quick links</h3>
              <nav className="space-y-3" aria-label="Footer">
                <Link href="/studio" className={footerLink}>
                  The studio
                </Link>
                <Link href="/equipment" className={footerLink}>
                  Equipment and backdrops
                </Link>
                <Link href="/services" className={footerLink}>
                  Prices and packages
                </Link>
                <Link href="/members" className={footerLink}>
                  Membership
                </Link>
                <Link href="/gift-vouchers" className={footerLink}>
                  Gift vouchers
                </Link>
                <Link href="/gallery" className={footerLink}>
                  Gallery
                </Link>
                <Link href="/faq" className={footerLink}>
                  FAQ
                </Link>
                <BookOnlineLink className={footerLink} location="footer">
                  Book online
                </BookOnlineLink>
              </nav>
            </div>

            {/* Column 3: Studio hire pages */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Studio hire</h3>
              <nav className="space-y-3" aria-label="Studio hire">
                {LANDING_PAGES.map((page) => (
                  <Link key={page.href} href={page.href} className={footerLink}>
                    {page.label}
                  </Link>
                ))}
                <Link href="/services#pricing-package" className={footerLink}>
                  Photo sessions with our photographer
                </Link>
              </nav>
            </div>

            {/* Column 4: Contact */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Contact</h3>
              <div className="space-y-3 text-white/80">
                <p>
                  {SITE.address.unit}, {SITE.address.street}
                  <br />
                  {SITE.address.area}, {SITE.address.city} {SITE.address.postcode}
                </p>
                <p>
                  <a href={`mailto:${SITE.email}`} className="hover:text-white transition">
                    {SITE.email}
                  </a>
                </p>
                <p>
                  <a href={SITE.phoneHref} className="hover:text-white transition">
                    {SITE.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={SITE.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-white transition"
                  >
                    Get directions
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower footer. Extra bottom space on phones so the sticky booking bar doesn't cover it. */}
      <div className="px-4 pt-8 pb-28 text-sm text-[var(--muted-plum)] sm:px-6 md:pb-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="pt-8 border-t border-[var(--lavender)] text-center">
            <div className="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
              <Link
                href="/terms"
                className="text-[var(--muted-plum)] hover:text-[var(--primary)] transition"
              >
                Terms and conditions
              </Link>
              <Link
                href="/privacy"
                className="text-[var(--muted-plum)] hover:text-[var(--primary)] transition"
              >
                Privacy notice
              </Link>
              <Link
                href="/faq"
                className="text-[var(--muted-plum)] hover:text-[var(--primary)] transition"
              >
                FAQ
              </Link>
            </div>
            <p className="text-sm text-[var(--muted-plum)]" suppressHydrationWarning>
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

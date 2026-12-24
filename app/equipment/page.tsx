"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SiteFooter, FinalCtaSection } from "@/components/StudioSections";
import { BookNowButton } from "@/components/booking/BookNowButton";
import { GradientBars } from "@/components/ui/gradient-bars";
import { useScrollAnimation } from "@/lib/useScrollAnimation";

const equipmentCategories = [
  {
    title: "Lighting",
    description:
      "Strobes with a range of modifiers, continuous LED panels for video and reels, softboxes for soft, even light, and reflectors and diffusers to shape it.",
    items: [
      {
        name: "Softboxes",
        description: "For soft, even light on faces, clothes and products.",
        image: "/assets/equipment/IMG_8064-web.jpg",
      },
      {
        name: "Continuous LED panels",
        description: "Constant light for video, reels and seeing exactly what you'll get.",
        image: "/assets/equipment/IMG_8065-web.jpg",
      },
      {
        name: "Strobes and modifiers",
        description: "Studio strobes with a range of modifiers for stills.",
        image: "/assets/equipment/33e978bc-6077-4c5d-9f38-9d23945f3353.jpg",
      },
      {
        name: "Reflectors and diffusers",
        description: "To bounce, soften and shape the light.",
        image: "/assets/equipment/f8c6e9ae-3bde-4eb0-a641-4d937ede8ef1.jpg",
      },
    ],
  },
  {
    title: "Studio kit",
    description:
      "A tethering table so you can shoot straight to a laptop, plus light stands, a clothing rail and hangers, a steamer, stools and plinths.",
    items: [
      {
        name: "Light stands",
        description: "Stands for every light, set up before you arrive.",
        image: "/assets/equipment/772b9e7a-95cf-4571-bd3c-32ea448e8743.jpg",
      },
      {
        name: "Tethering table",
        description: "Shoot straight to a laptop and check every frame as you go.",
        image: "/assets/equipment/13bad677-2b14-47e9-9797-3bd7cd6b030a.jpg",
      },
      {
        name: "Clothing rails and hangers",
        description: "Hang the day's looks in order, ready to change.",
        image: "/assets/equipment/IMG_7860.JPG",
      },
      {
        name: "Steamer",
        description: "Get creases out of clothes before they go on camera.",
        image: "/assets/equipment/IMG_7857.JPG",
      },
    ],
  },
  {
    title: "Backdrops",
    description: "A white cyclorama, a textured grey backdrop and colour paper rolls.",
    items: [
      {
        name: "White cyclorama",
        description: "A curved white wall for clean e-commerce, product and model shots.",
        image: "/assets/equipment/242d43f4-d4c0-4ade-b950-5a04b012071b.jpg",
      },
      {
        name: "Textured grey backdrop",
        description: "Adds depth for editorial shots and portraits.",
        image: "/assets/equipment/3f4d65d6-7a25-44cc-a4f4-a1ded7995f3a.jpg",
      },
      {
        name: "Colour paper rolls",
        description: "A choice of colours for a bolder background.",
        image: "/assets/equipment/778a9017-2de1-4356-9b68-319676e1ca7d.jpg",
      },
      {
        name: "Lounge corner",
        description: "A styled corner for lifestyle shots and sit-down content.",
        image: "/assets/equipment/841f2228-3c39-4fed-9332-ae597017fca7.jpg",
      },
    ],
  },
  {
    title: "Props and comfort",
    description:
      "Props, stools and plinths for your set. A changing room, a Bluetooth speaker and a kitchenette with free tea and coffee for everyone on the shoot.",
    items: [
      {
        name: "Stools and plinths",
        description: "For seated portraits and for raising products to the right height.",
        image: "/assets/equipment/846c0cf7-12e1-4b08-97e2-757b380dee98.jpg",
      },
      {
        name: "Product table",
        description: "A table for flat lays and small product shots.",
        image: "/assets/equipment/IMG_7861.JPG",
      },
      {
        name: "Props",
        description: "A selection of props to style your set. Ask us what's in stock.",
        image: "/assets/equipment/IMG_7863-web.jpg",
      },
    ],
  },
];

function EquipmentTabs() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-white py-16 md:py-20 lg:py-24 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Tab Navigation */}
        <div className="mb-10 md:mb-14">
          <div className="border-b-2 border-[var(--border)]">
            <div className="flex flex-wrap justify-center gap-2 md:gap-4">
              {equipmentCategories.map((category, index) => (
                <button
                  key={category.title}
                  onClick={() => setActiveTab(index)}
                  className={`px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-medium transition-all duration-300 whitespace-nowrap border-b-2 ${
                    activeTab === index
                      ? "text-[var(--primary)] font-semibold border-[var(--primary)] -mb-[2px]"
                      : "text-[var(--muted-plum)] hover:text-[var(--primary)] border-transparent"
                  }`}
                  aria-selected={activeTab === index}
                  role="tab"
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Panels */}
        <div className="relative min-h-[500px]">
          {equipmentCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              role="tabpanel"
              className={`transition-opacity duration-500 ease-in-out ${
                activeTab === categoryIndex ? "opacity-100 block" : "opacity-0 hidden"
              }`}
            >
              {/* Category Header */}
              <div className="mb-10 md:mb-14 text-center max-w-3xl mx-auto">
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-[var(--primary)] mb-4">
                  {category.title}
                </h2>
                <p className="text-base md:text-lg text-[var(--muted-plum)] leading-relaxed">
                  {category.description}
                </p>
              </div>

              {/* Equipment Grid */}
              <div className="grid gap-8 md:gap-10 md:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item, itemIndex) => (
                  <article
                    key={item.name}
                    className="group bg-white rounded-2xl border border-[var(--border)] hover:border-[var(--primary)] transition-all duration-300 hover:shadow-lg overflow-hidden"
                  >
                    {/* Image Container */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-[var(--background)]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        loading={activeTab === categoryIndex && itemIndex < 3 ? "eager" : "lazy"}
                        quality={85}
                      />
                      {/* Subtle overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-5 md:p-6 flex flex-col">
                      <h3 className="font-heading text-lg md:text-xl font-semibold text-[var(--primary)] mb-2 group-hover:text-[var(--primary)] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-sm md:text-base text-[var(--muted-plum)] leading-relaxed mb-4 flex-grow">
                        {item.description}
                      </p>
                      <BookNowButton offer="hire" className="btn-primary text-center mt-auto">
                        Check availability
                      </BookNowButton>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function EquipmentPage() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();

  return (
    <div className="bg-[var(--base)]">
      {/* Hero Section - Simplified and More Focused */}
      <section 
        className="relative min-h-[50vh] -mt-[73px] pt-[73px] pb-12 md:pb-16 lg:pb-20"
        style={{ backgroundColor: 'var(--hero-background)' }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <GradientBars colors={['var(--primary)', 'transparent']} />
        </div>
        
        <div 
          ref={heroRef}
          className={`relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 lg:pt-20 transition-all duration-700 ${
            heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-[var(--primary)] mb-4">
              Equipment and backdrops
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6 text-[var(--primary)]">
              Studio equipment included with every booking
            </h1>

            <p className="text-base md:text-lg mb-8 leading-relaxed text-[var(--primary)] max-w-2xl mx-auto">
              Everything below comes with your hire at no extra cost. Tell us what you&apos;re
              shooting and we&apos;ll have it set up before you arrive.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <BookNowButton offer="hire" className="btn-primary group">
                <span className="flex items-center gap-2">
                  Check availability
                  <svg
                    className="w-5 h-5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </BookNowButton>
              <Link 
                href="#main-content"
                className="group rounded-full border border-white bg-transparent text-white hover:bg-white hover:text-[var(--primary)] transition-all duration-300 inline-flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4 font-medium text-sm"
              >
                <span className="flex items-center gap-2">
                  See the list
                  <svg 
                    className="w-5 h-5 transition-transform group-hover:translate-y-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="w-full relative z-10">
        {/* Equipment Categories - Tabbed Interface */}
        <EquipmentTabs />

        {/* Additional Info Section - Matching Homepage Style */}
        <section 
          className="relative py-16 md:py-24 lg:py-32 overflow-hidden"
          style={{
            backgroundColor: 'var(--hero-background)'
          }}
        >
          <GradientBars colors={['var(--primary)', 'transparent']} />
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.4em] text-[var(--primary)]">
                  No extra charge
                </p>
                <h3 className="font-heading text-3xl sm:text-4xl text-[var(--primary)]">
                  Set up before you arrive
                </h3>
                <p className="text-lg text-[var(--primary)] leading-relaxed">
                  Send us your mood board or shot list and we&apos;ll set up the lights and
                  backdrop before your start time, so you&apos;re not paying to set up.
                </p>
                <ul className="space-y-4 text-[var(--primary)]">
                  {[
                    "Lighting, backdrops and studio kit included in the hourly price",
                    "A changing room, rails and a steamer for clothing shoots",
                    "Wi-Fi, a Bluetooth speaker and free tea and coffee",
                    "Open 8am to 11pm, 7 days a week",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg
                        className="h-6 w-6 text-[var(--primary)] mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.4em] text-[var(--primary)]">
                  Something not listed?
                </p>
                <h3 className="font-heading text-3xl sm:text-4xl text-[var(--primary)]">
                  Ask us before you book
                </h3>
                <p className="text-lg text-[var(--primary)] leading-relaxed">
                  Need something we haven&apos;t listed? Message us before your booking and
                  we&apos;ll tell you straight away if we have it.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <BookNowButton offer="hire" className="btn-primary">
                    Check availability
                  </BookNowButton>
                  <Link
                    href="/#contact"
                    className="group rounded-full border border-white bg-transparent text-white hover:bg-white hover:text-[var(--primary)] transition-all duration-300 inline-flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4 font-medium text-sm"
                  >
                    Ask about equipment
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FinalCtaSection />
      </main>
      <div className="relative z-20">
        <SiteFooter />
      </div>
    </div>
  );
}



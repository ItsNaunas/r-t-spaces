import { BOOKING_PACKAGES } from "@/lib/pricing";
import { NEARBY_AREAS, PRICES, SESSION_PACKAGE_IDS, SITE } from "@/lib/site";

export const BUSINESS_ID = `${SITE.url}/#business`;
const WEBSITE_ID = `${SITE.url}/#website`;

const KIT = [
  "White cyclorama",
  "Textured and colour backdrops",
  "Strobes",
  "Continuous LED panels",
  "Softboxes",
  "Tethering table",
  "Changing room",
  "Clothing rails and hangers",
  "Steamer",
  "Bluetooth speaker",
  "Kitchenette with tea and coffee",
  "Props, stools and a lounge corner",
  "Wi-Fi",
  "Limited private parking",
];

const hourlyOffer = (name: string, price: number, description: string) => ({
  "@type": "Offer",
  name,
  description,
  priceCurrency: "GBP",
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price,
    priceCurrency: "GBP",
    unitCode: "HUR",
    unitText: "hour",
  },
});

/** Christmas Day closures for this year and next, so a build in late December stays correct. */
function christmasClosures(now: Date = new Date()) {
  const year = now.getFullYear();
  return [year, year + 1].map((y) => ({
    "@type": "OpeningHoursSpecification",
    validFrom: `${y}-12-25`,
    validThrough: `${y}-12-25`,
    opens: "00:00",
    closes: "00:00",
  }));
}

/** LocalBusiness markup for the studio, rendered on every public page. */
export function businessJsonLd() {
  const sessions = BOOKING_PACKAGES.filter((p) => SESSION_PACKAGE_IDS.includes(p.id));
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    additionalType: "http://www.productontology.org/id/Photographic_studio",
    "@id": BUSINESS_ID,
    name: SITE.name,
    alternateName: SITE.shortName,
    description: `A private ${SITE.studioSize} photography and content studio for hire in Manor Park, East London. White cyclorama, strobes, LED panels, softboxes and a changing room included. Hire it by the hour from £${PRICES.hourly}, or book a photo session with our photographer.`,
    url: SITE.url,
    telephone: SITE.phoneE164,
    email: SITE.email,
    image: [
      `${SITE.url}/assets/logo/social.png`,
      `${SITE.url}/assets/hero/studio-hero.jpg`,
    ],
    logo: `${SITE.url}/assets/logo/favicon.png`,
    priceRange: "££",
    currenciesAccepted: "GBP",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE.address.unit}, ${SITE.address.street}, ${SITE.address.area}`,
      addressLocality: SITE.address.city,
      postalCode: SITE.address.postcode,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    hasMap: SITE.googleMapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: SITE.hours.opens,
        closes: SITE.hours.closes,
      },
    ],
    specialOpeningHoursSpecification: christmasClosures(),
    areaServed: [...NEARBY_AREAS, "East London"].map((name) => ({ "@type": "Place", name })),
    amenityFeature: KIT.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    sameAs: [SITE.instagramUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Studio hire and photo sessions",
      itemListElement: [
        hourlyOffer(
          "Studio hire",
          PRICES.hourly,
          `Hire the whole studio by the hour, ${PRICES.minimumHours}-hour minimum. Lighting and backdrops included.`
        ),
        hourlyOffer(
          "Student studio hire",
          PRICES.studentHourly,
          "Student rate for personal and course work. Valid student ID needed."
        ),
        ...sessions.map((p) => ({
          "@type": "Offer",
          name: p.title,
          description: `${p.duration}. Photo session with our photographer, Monday to Thursday.`,
          price: p.price,
          priceCurrency: "GBP",
        })),
      ],
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.url,
    inLanguage: "en-GB",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

/** Serialise JSON-LD for a <script> tag, escaping "<" so content can't close the tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

import { BOOKING_PACKAGES, PRICING_CONFIG } from "@/lib/pricing";

/**
 * Business facts in one place, so the header, footer, schema and landing
 * pages can't drift apart. Confirmed with the owner in December 2026.
 */
export const SITE = {
  name: "RT Spaces Photography Studio",
  shortName: "RT Spaces",
  url: "https://www.rtspaces.co.uk",
  phoneDisplay: "07944 667000",
  phoneHref: "tel:+447944667000",
  phoneE164: "+447944667000",
  email: "enquires@rtspaces.co.uk",
  instagramUrl: "https://www.instagram.com/rtspaces/",
  instagramHandle: "@rtspaces",
  address: {
    unit: "Unit 3E, Room 1",
    street: "736-740 Romford Road",
    area: "Manor Park",
    city: "London",
    postcode: "E12 6BT",
    country: "GB",
  },
  geo: { latitude: 51.5525951, longitude: 0.0535208 },
  /** The Google Business Profile listing in Google Maps. */
  googleMapsUrl: "https://maps.google.com/?cid=1902215700661474787",
  /** Opens the Google listing with its reviews. */
  googleReviewsUrl: "https://g.page/r/CeMVGfQZB2YaEBM",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=736-740+Romford+Road,+Manor+Park,+London+E12+6BT&z=16&hl=en&output=embed",
  hours: {
    opens: "08:00",
    closes: "23:00",
    label: "8am–11pm, 7 days a week",
    closedNote: "Closed Christmas Day",
  },
  studioSize: "5m × 5m",
} as const;

export const ADDRESS_ONE_LINE = `${SITE.address.unit}, ${SITE.address.street}, ${SITE.address.area}, ${SITE.address.city} ${SITE.address.postcode}`;

export const SESSION_PACKAGE_IDS = [
  "essential-studio",
  "signature-studio",
  "luxury-studio",
  "engagement-story",
];

const studentPackage = BOOKING_PACKAGES.find((p) => p.id === "student-studio-hire");
const sessionPackages = BOOKING_PACKAGES.filter((p) => SESSION_PACKAGE_IDS.includes(p.id));

/** Headline prices, read from the same pricing file the booking system uses. */
export const PRICES = {
  hourly: PRICING_CONFIG.hourlyRate,
  minimumHours: PRICING_CONFIG.minimumHours,
  studentHourly: studentPackage?.hourlyRate ?? 35,
  sessionsFrom: Math.min(...sessionPackages.map((p) => p.price)),
} as const;

/** Areas the Manor Park studio is easy to reach from. */
export const NEARBY_AREAS = ["Manor Park", "Ilford", "Forest Gate", "East Ham", "Stratford"] as const;

/** Landing pages, used by the footer, the homepage and the sitemap. */
export const LANDING_PAGES = [
  {
    href: "/photo-studio-hire-manor-park",
    label: "Photo studio hire in Manor Park",
  },
  {
    href: "/clothing-brand-photoshoot-studio",
    label: "Clothing brand photoshoots",
  },
  {
    href: "/content-creator-studio-east-london",
    label: "Content creator studio",
  },
] as const;

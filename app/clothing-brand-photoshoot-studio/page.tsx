import type { Metadata } from "next";
import { LandingPage, type LandingContent } from "@/components/LandingPage";
import { pageMetadata } from "@/lib/seo";
import { PRICES } from "@/lib/site";

const PATH = "/clothing-brand-photoshoot-studio";

export const metadata: Metadata = pageMetadata({
  title: "Photoshoot Studio for Clothing Brands and E-commerce",
  description: `A photo studio in Manor Park, East London for clothing brands: a white cyclorama for e-commerce shots, clothing rails, a steamer and a changing room. Hire by the hour from £${PRICES.hourly}.`,
  path: PATH,
});

const content: LandingContent = {
  path: PATH,
  breadcrumb: "Clothing brand photoshoot studio",
  eyebrow: "Clothing brands · E-commerce · Lookbooks",
  h1: "A photoshoot studio for clothing brands in East London",
  intro: `If you run a clothing brand or an online shop, you need clean, consistent product and model shots. Our studio in Manor Park, East London has a white cyclorama, studio lighting, clothing rails, a steamer and a changing room. It's all included when you hire the studio, from £${PRICES.hourly} an hour.`,
  image: {
    src: "/assets/gallery/09221174-0c46-4aa0-92c0-ee51b9af5ca4.jpg",
    alt: "A clothing shoot on the white backdrop, tethered to a laptop, at RT Spaces",
  },
  sections: [
    {
      heading: "Set up for clothing shoots",
      paragraphs: [
        "The white cyclorama gives you a clean, even background for e-commerce images. It curves into the floor, so there's no visible join behind full-length shots. When you want a different look for a lookbook or campaign, switch to the textured grey backdrop or a colour paper roll.",
      ],
      bullets: [
        "White cyclorama for e-commerce and full-length shots",
        "Textured grey and colour backdrops for lookbook images",
        "Strobes and softboxes for stills, LED panels for video",
        "Clothing rails, hangers and a steamer to keep the day's looks ready",
        "A changing room for models",
        "A tethering table, so you can check every shot on a laptop as you go",
      ],
    },
    {
      heading: "Plan your shoot day",
      paragraphs: [
        "Send us your shot list or mood board before the day. We'll set up the lights and backdrop before your start time, so your hours go on shooting, not setting up.",
        "Bring your own photographer, or shoot it yourself. You have the whole studio for your booking. There's Wi-Fi, a Bluetooth speaker and a kitchenette with tea and coffee for the team.",
      ],
    },
    {
      heading: "Prices",
      paragraphs: [
        `Studio hire is £${PRICES.hourly} an hour with a ${PRICES.minimumHours}-hour minimum, and the kit is included. There's no extra charge for the lights, backdrops, rails or changing room. Book as many hours as your shot list needs.`,
      ],
    },
    {
      heading: "Getting here",
      paragraphs: [
        "The studio is at 736-740 Romford Road, Manor Park, E12, a short walk from Manor Park station on the Elizabeth line. There's limited private parking at the studio, plus street parking nearby. Street parking is free after 5pm Monday to Saturday and all day Sunday.",
        "We're open 8am to 11pm, 7 days a week, so you can fit a shoot around a working day or run a long day from morning to night.",
      ],
    },
  ],
  faqs: [
    {
      question: "Can we shoot e-commerce and lookbook images in one booking?",
      answer:
        "Yes. Use the white cyclorama for clean product and model shots, then switch to the textured grey backdrop or a colour paper roll for lookbook images. Tell us the order and we'll have the first set-up ready.",
    },
    {
      question: "Is there somewhere for models to change?",
      answer: "Yes. There's a changing room, plus clothing rails, hangers and a steamer.",
    },
    {
      question: "Do we need to bring our own lighting?",
      answer:
        "No. Strobes, continuous LED panels and softboxes are included, with light stands and modifiers.",
    },
    {
      question: "How many people can we bring?",
      answer:
        "The studio is 5m × 5m. For a bigger team, ask us before you book and we'll tell you what works.",
    },
    {
      question: "How do we book?",
      answer:
        "Book online: choose studio hire, pick a time and pay your deposit. We'll confirm by email.",
    },
  ],
  cta: {
    heading: "Book your next product shoot",
    text: `Studio hire from £${PRICES.hourly} an hour with the cyclorama, lighting, rails and changing room included.`,
  },
  service: {
    name: "Clothing brand and e-commerce photoshoot studio",
    serviceType: "Photography studio hire for clothing brands",
    description:
      "Hourly studio hire in Manor Park, East London for clothing brands and online shops, with a white cyclorama, lighting, clothing rails, a steamer and a changing room included.",
  },
};

export default function ClothingBrandPhotoshootStudioPage() {
  return <LandingPage content={content} />;
}

import type { Metadata } from "next";
import { LandingPage, type LandingContent } from "@/components/LandingPage";
import { pageMetadata } from "@/lib/seo";
import { ADDRESS_ONE_LINE, PRICES } from "@/lib/site";

const PATH = "/photo-studio-hire-manor-park";

export const metadata: Metadata = pageMetadata({
  title: "Photo Studio Hire in Manor Park, E12",
  description: `Hire a private 5m × 5m photo studio in Manor Park, E12, a short walk from the Elizabeth line. Easy to reach from Ilford, Forest Gate, East Ham and Stratford. From £${PRICES.hourly} an hour.`,
  path: PATH,
});

const content: LandingContent = {
  path: PATH,
  breadcrumb: "Photo studio hire in Manor Park",
  eyebrow: "Manor Park · E12 · East London",
  h1: "Photo studio hire in Manor Park, East London",
  intro: `RT Spaces Photography Studio is a private 5m × 5m photo studio on Romford Road in Manor Park, E12. Hire it by the hour from £${PRICES.hourly}, with a white cyclorama, lighting, backdrops and a changing room included. It's a short walk from Manor Park station on the Elizabeth line, so it's easy to reach from Ilford, Forest Gate, East Ham and Stratford.`,
  image: {
    src: "/assets/studios/919177f2-e71e-4881-90d0-b0eef3b4ccfc.jpg",
    alt: "The white cyclorama at RT Spaces Photography Studio in Manor Park, E12",
  },
  sections: [
    {
      heading: "What you get when you hire the studio",
      paragraphs: [
        "You have the whole studio to yourself for your booking. The kit is included in the hourly price. Send us your shot list and we'll set up the lights and backdrop before you arrive.",
      ],
      bullets: [
        "A white cyclorama, plus textured and colour backdrops",
        "Strobes, continuous LED panels and softboxes",
        "A tethering table, clothing rails, hangers and a steamer",
        "A changing room, Wi-Fi, a Bluetooth speaker and a kitchenette with tea and coffee",
        "Props, stools and a lounge corner",
      ],
    },
    {
      heading: "Getting to the studio",
      paragraphs: [
        `The address is ${ADDRESS_ONE_LINE}. Manor Park station on the Elizabeth line is a short walk away.`,
        "On the Elizabeth line, Manor Park is one stop from Ilford and Forest Gate, and three stops from Stratford. East Ham is just to the south. If you're coming from central London, the Elizabeth line takes you straight to Manor Park.",
        "There's limited private parking at the studio, plus street parking nearby. Street parking is free after 5pm Monday to Saturday and all day Sunday, which helps with evening and weekend shoots.",
      ],
    },
    {
      heading: "Opening hours and prices",
      paragraphs: [
        `The studio is open 8am to 11pm, 7 days a week, and closed on Christmas Day. Studio hire is £${PRICES.hourly} an hour with a ${PRICES.minimumHours}-hour minimum. Students pay £${PRICES.studentHourly} an hour for personal and course work, with valid student ID.`,
        `If you'd rather we shot it for you, our photo sessions start at £${PRICES.sessionsFrom} for 2 hours with 5 edited images, Monday to Thursday.`,
      ],
    },
    {
      heading: "Who uses the studio",
      paragraphs: [
        "Clothing brands shoot lookbooks and e-commerce images on the cyclorama. Photographers bring clients in for headshots and portraits. Content creators film reels and videos under the LED panels. Our photo session packages take up to 6 people.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do I get to the studio by train?",
      answer:
        "Take the Elizabeth line to Manor Park station. The studio is a short walk away at 736-740 Romford Road.",
    },
    {
      question: "Is there parking at the studio?",
      answer:
        "There's limited private parking at the studio, plus street parking nearby. Street parking is free after 5pm Monday to Saturday and all day Sunday.",
    },
    {
      question: "Is the studio near Ilford and Stratford?",
      answer:
        "Yes. Manor Park is one stop from Ilford and three stops from Stratford on the Elizabeth line. The studio is on Romford Road, between Forest Gate and Ilford.",
    },
    {
      question: "What are the opening hours?",
      answer: "8am to 11pm, 7 days a week. We're closed on Christmas Day.",
    },
    {
      question: "How much does studio hire cost?",
      answer: `£${PRICES.hourly} an hour, with a ${PRICES.minimumHours}-hour minimum. Students pay £${PRICES.studentHourly} an hour with valid student ID. Lighting, backdrops and the changing room are included.`,
    },
  ],
  cta: {
    heading: "Book the studio in Manor Park",
    text: "Pick a time, pay your deposit online and we'll confirm by email. Open 8am to 11pm, 7 days a week.",
  },
  service: {
    name: "Photo studio hire in Manor Park",
    serviceType: "Photography studio hire",
    description:
      "Hourly hire of a private 5m × 5m photo studio in Manor Park, East London, with a white cyclorama, lighting, backdrops and a changing room included.",
  },
};

export default function PhotoStudioHireManorParkPage() {
  return <LandingPage content={content} />;
}

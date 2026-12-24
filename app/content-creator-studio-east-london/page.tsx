import type { Metadata } from "next";
import { LandingPage, type LandingContent } from "@/components/LandingPage";
import { pageMetadata } from "@/lib/seo";
import { PRICES } from "@/lib/site";

const PATH = "/content-creator-studio-east-london";

export const metadata: Metadata = pageMetadata({
  title: "Content Creator Studio in East London",
  description: `Film reels, TikToks and YouTube videos in a private studio in Manor Park, East London. LED panels, backdrops, a lounge corner and Wi-Fi included. From £${PRICES.hourly} an hour, open 8am–11pm.`,
  path: PATH,
});

const content: LandingContent = {
  path: PATH,
  breadcrumb: "Content creator studio",
  eyebrow: "Reels · YouTube · Brand content",
  h1: "A content creator studio in East London",
  intro: `Our studio in Manor Park, East London is a private space to film reels, TikToks, YouTube videos and brand content. Continuous LED panels, backdrops, a lounge corner and Wi-Fi are all included, from £${PRICES.hourly} an hour. We're open 8am to 11pm every day.`,
  image: {
    src: "/assets/home/IMG_7808.JPG",
    alt: "The styled lounge corner at RT Spaces, used for sit-down content",
  },
  sections: [
    {
      heading: "Kit for video and photos",
      paragraphs: [
        "Continuous LED panels give you steady light that you can see on your phone or camera screen as you film. Softboxes soften it for faces, and strobes are there when you want photos too.",
      ],
      bullets: [
        "Continuous LED panels and softboxes",
        "A white cyclorama, a textured grey backdrop and colour paper rolls",
        "A lounge corner, stools and props for sit-down content",
        "A Bluetooth speaker for music between takes",
        "Wi-Fi for uploading and checking your content",
        "A changing room and clothing rails for outfit changes",
      ],
    },
    {
      heading: "Plan a content day",
      paragraphs: [
        "A longer booking lets you film several videos in one go. Bring your outfits, hang them on the rails, and move between the cyclorama, a colour backdrop and the lounge corner for different looks.",
        "Send us a list of the set-ups you want and we'll have the first one ready when you arrive.",
        "Need photos for thumbnails or brand posts too? The strobes and softboxes are ready, and the tethering table lets you check shots on a laptop as you go. The kitchenette has tea and coffee for breaks.",
      ],
    },
    {
      heading: "Opening hours and prices",
      paragraphs: [
        `The studio is open 8am to 11pm, 7 days a week, so you can film after work or at the weekend. Hire is £${PRICES.hourly} an hour with a ${PRICES.minimumHours}-hour minimum. Students pay £${PRICES.studentHourly} an hour for personal and course work, with valid student ID.`,
      ],
    },
    {
      heading: "Where we are",
      paragraphs: [
        "We're on Romford Road in Manor Park, E12, a short walk from Manor Park station on the Elizabeth line. Ilford, Forest Gate, East Ham and Stratford are all close by.",
        "There's limited private parking at the studio, plus street parking nearby. Street parking is free after 5pm Monday to Saturday and all day Sunday.",
      ],
    },
  ],
  faqs: [
    {
      question: "Can I film TikToks and reels on my phone?",
      answer:
        "Yes. The LED panels give steady light for phone and camera video, so you don't need to bring your own lights.",
    },
    {
      question: "Is there Wi-Fi?",
      answer: "Yes, Wi-Fi is available during your booking.",
    },
    {
      question: "Can I bring friends or a small crew?",
      answer:
        "Yes. You have the whole studio for your booking. The studio is 5m × 5m, so for bigger groups, ask us before you book.",
    },
    {
      question: "Can I play music while I film?",
      answer: "Yes. There's a Bluetooth speaker you can connect your phone to.",
    },
    {
      question: "What's the minimum booking?",
      answer: `${PRICES.minimumHours} hours at £${PRICES.hourly} an hour. Students can book from 1 hour at £${PRICES.studentHourly} an hour.`,
    },
  ],
  cta: {
    heading: "Book a content day",
    text: `From £${PRICES.hourly} an hour, with LED panels, backdrops and Wi-Fi included. Open 8am to 11pm, 7 days a week.`,
  },
  service: {
    name: "Content creator studio in East London",
    serviceType: "Content creation studio hire",
    description:
      "Hourly hire of a private studio in Manor Park, East London for filming reels, TikToks, YouTube videos and brand content, with LED panels, backdrops and Wi-Fi included.",
  },
};

export default function ContentCreatorStudioPage() {
  return <LandingPage content={content} />;
}

import type { Metadata } from "next";
import {
  AboutUsSection,
  ContactSection,
  EmailSubscriptionSection,
  HowItWorksSection,
  SiteFooter,
  StudioFeaturesSection,
  StudioHeroStats,
} from "@/components/StudioSections";
import { HeroSection } from "@/components/HeroSection";
import {
  StatsStrip,
  OfferForkSection,
  GalleryTeaserSection,
  UseCasesSection,
} from "@/components/HomeSections";
import { pageMetadata } from "@/lib/seo";

// The LocalBusiness and WebSite structured data are rendered for every page in app/layout.tsx.
export const metadata: Metadata = pageMetadata({
  title: "Photography Studio Hire in Manor Park, East London | RT Spaces Photography Studio",
  absoluteTitle: true,
  description:
    "Private photography and content studio for hire in Manor Park, East London. White cyclorama, lighting and changing room included. From £55 an hour, open 8am–11pm daily.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <main id="main-content" className="w-full">
        <StudioHeroStats />
        <OfferForkSection />
        <UseCasesSection />
        <StudioFeaturesSection />
        <HowItWorksSection />
        <GalleryTeaserSection />
        {/* TestimonialSection removed until real client reviews replace the placeholder/stock ones */}
        <AboutUsSection />
        <ContactSection />
        <EmailSubscriptionSection />
      </main>
      <SiteFooter />
    </>
  );
}

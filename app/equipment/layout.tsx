import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Studio Equipment Included with Every Booking",
  description:
    "Strobes, LED panels, softboxes, a white cyclorama, colour backdrops and a tethering table come with every hire at our Manor Park photo studio in East London, at no extra cost.",
  path: "/equipment",
});

export default function EquipmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

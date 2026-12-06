import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "The Studio: 5m × 5m with a White Cyclorama",
  description:
    "Take a look around our 5m × 5m photo studio in Manor Park, East London: white cyclorama, textured and colour backdrops, strobes, LED panels, a changing room and a kitchenette.",
  path: "/studio",
});

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

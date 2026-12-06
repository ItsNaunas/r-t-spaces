import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gallery: Photos of the Studio",
  description:
    "Photos of our photo studio in Manor Park, East London: the white cyclorama, lighting set-ups, styled corners and the product shoot table.",
  path: "/gallery",
});

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

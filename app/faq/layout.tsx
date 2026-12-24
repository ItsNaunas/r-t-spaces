import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ: Hiring the Studio",
  description:
    "Opening hours, parking, kit, deposits and how to find our photo studio in Manor Park, East London, a short walk from Manor Park station on the Elizabeth line.",
  path: "/faq",
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book Online: Check Studio Availability",
  description:
    "Check availability and book photo studio hire or a photo session in Manor Park, East London. Pick a time and pay your deposit online in a few minutes.",
  path: "/book-online",
});

export default function BookOnlineLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

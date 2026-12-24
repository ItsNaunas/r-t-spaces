import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Prices: Photo Studio Hire and Photo Sessions",
  description:
    "Photo studio hire in Manor Park, East London from £55 an hour (2-hour minimum), or £35 an hour for students. Photo sessions with our photographer from £110.",
  path: "/services",
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Studio Membership for Regular Shoots",
  description:
    "Monthly membership for photographers and creators who use our Manor Park studio often. Studio hours included every month, lower top-up rates and a three-month minimum.",
  path: "/members",
});

export default function MembersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

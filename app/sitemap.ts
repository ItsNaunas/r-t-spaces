import type { MetadataRoute } from "next";
import { LANDING_PAGES, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only pages that return 200 and are meant to be indexed. /policies is a
  // redirect to /terms and /blog is an empty "coming soon" page, so both are left out.
  const routes: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    ...LANDING_PAGES.map((p) => ({ path: p.href, priority: 0.9 })),
    { path: "/services", priority: 0.8 },
    { path: "/book-online", priority: 0.8 },
    { path: "/studio", priority: 0.7 },
    { path: "/equipment", priority: 0.7 },
    { path: "/gallery", priority: 0.6 },
    { path: "/faq", priority: 0.6 },
    { path: "/members", priority: 0.5 },
    { path: "/gift-vouchers", priority: 0.5 },
    { path: "/terms", priority: 0.3 },
    { path: "/privacy", priority: 0.3 },
  ];
  const lastModified = new Date();
  return routes.map(({ path, priority }) => ({
    url: `${SITE.url}${path}`,
    lastModified,
    changeFrequency: "weekly",
    priority,
  }));
}

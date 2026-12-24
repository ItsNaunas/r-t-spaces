import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const OG_IMAGE = {
  url: "/assets/logo/social.png",
  width: 1200,
  height: 630,
  alt: "RT Spaces Photography Studio, Manor Park, East London",
};

/**
 * Metadata for one public page: unique title and description, a canonical
 * URL, and Open Graph/Twitter tags that point at this page (not the homepage).
 * Next.js replaces a parent's openGraph object rather than merging it, so every
 * page builds its own full set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noindex = false,
}: {
  /** Page title. The root layout adds " | RT Spaces Photography Studio" unless absoluteTitle is set. */
  title: string;
  description: string;
  /** Path from the site root, e.g. "/studio". */
  path: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE.name,
      locale: "en_GB",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

import type { Metadata } from "next";
import { SiteFooter } from "@/components/StudioSections";
import { pageMetadata } from "@/lib/seo";

// Kept out of search results until it has posts: an empty page doesn't help.
export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Studio tips and news from RT Spaces Photography Studio in Manor Park, East London. Coming soon.",
  path: "/blog",
  noindex: true,
});

export default function BlogPage() {
  return (
    <div className="bg-[var(--base)]">
      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-4 pb-16 pt-12 sm:gap-16 sm:px-6 lg:px-8">
        <section className="space-y-6">
          <p className="text-sm uppercase tracking-[0.4em] text-[var(--muted-plum)]">
            Blog
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-[var(--primary)]">
            Blog
          </h1>
          <p className="max-w-3xl text-lg text-[var(--muted-plum)]">
            Coming soon. We&apos;ll post lighting set-ups, shoot ideas and studio news here.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

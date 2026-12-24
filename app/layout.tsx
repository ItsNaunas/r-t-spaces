import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { PublicChrome } from "@/app/_components/PublicChrome";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { Analytics } from "@vercel/analytics/next";
import { AttributionCapture } from "@/components/AttributionCapture";
import { SITE } from "@/lib/site";
import { OG_IMAGE } from "@/lib/seo";
import { businessJsonLd, jsonLdString, websiteJsonLd } from "@/lib/schema";

// Space Grotesk (Display / Heading Font — modern geometric sans)
const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: 'swap',
});

// Inter (Body Font — clean geometric sans)
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: 'swap',
});

// New Icon Script (Primary Script Font)
const newIconScript = localFont({
  src: [
    { path: "../fonts/new-icon-script-regular.otf", weight: "400" },
  ],
  variable: "--font-script",
  display: 'swap',
  fallback: ['cursive'],
});

const DEFAULT_TITLE = "Photography Studio Hire in Manor Park, East London | RT Spaces Photography Studio";
const DEFAULT_DESCRIPTION =
  "Private photography and content studio for hire in Manor Park, East London. White cyclorama, lighting and changing room included. From £55 an hour, open 8am–11pm daily.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE.name,
  // Google Search Console ownership check (property https://www.rtspaces.co.uk/).
  verification: {
    google: "rsb9B_vOop4jcjKWWWB175Mgl9objOZK7PMYCzsGKXI",
  },
  icons: {
    icon: [
      { url: '/assets/logo/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/logo/favicon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/assets/logo/favicon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/assets/logo/favicon.png',
  },
  // Defaults only. Each public page sets its own title, description, canonical
  // URL and Open Graph tags through pageMetadata() in lib/seo.ts.
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    siteName: SITE.name,
    images: [OG_IMAGE], // Landscape image (1200x630) for social sharing
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${newIconScript.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(businessJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(websiteJsonLd()) }}
        />
        <BookingProvider>
          <PublicChrome />
          {children}
        </BookingProvider>
        <Analytics />
        <AttributionCapture />
      </body>
    </html>
  );
}

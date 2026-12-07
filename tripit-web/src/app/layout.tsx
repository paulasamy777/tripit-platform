import "~/styles/globals.css";

import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "~/components/motion/MotionProvider";
import { ScrollProgress } from "~/components/motion/ScrollProgress";
import { JsonLd } from "~/components/seo/JsonLd";
import { OG_IMAGE, SITE_CONFIG } from "~/data/tripit";
import { env } from "~/env";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A09", // keep in sync with --color-surface-base
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: SITE_CONFIG.title,
    template: "%s | Tripit",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Tripit",
    "senior trips Egypt",
    "school senior trips",
    "Ain Sokhna senior trip",
    "Fayoum senior trip",
    "Ras Sudr senior trip",
    "Galala day trip",
    "MK Agency",
    "graduating class trips Egypt",
  ],
  authors: [{ name: "Tripit · MK Agency" }],
  creator: "Tripit",
  publisher: "MK Agency",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: SITE_CONFIG.logo.src, type: "image/png" }],
    apple: [{ url: SITE_CONFIG.logo.src, type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: OG_IMAGE.src,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [OG_IMAGE.src],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-surface-base text-ink-primary min-h-screen font-sans antialiased">
        <a
          href="#main-content"
          className="focus:bg-brand-yellow focus:text-ink-inverse sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <JsonLd />

        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";

import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/providers/Providers";
import { FluidBackground } from "@/components/ui/FluidBackground";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.businessUrl),
  title: {
    default: `${site.brand}${site.tld} | Coding tutor, website & UI/UX design services`,
    template: `%s | ${site.brand}${site.tld}`,
  },
    alternates: {
    canonical: "/",
  },
  description: site.description,
  openGraph: {
    title: `${site.brand}${site.tld} | Coding tutor, website & UI/UX design services`,
    description: site.description,
    type: "website",
    url: site.businessUrl,
    siteName: "Nefer",
    locale: "id_ID",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#090D16" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        <Providers>
          <a
            href="#main"
            className="fixed left-4 top-4 z-[60] -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm text-chalk transition-transform focus:translate-y-0 dark:bg-chalk dark:text-ink"
          >
            Skip to content
          </a>
          <FluidBackground />
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}

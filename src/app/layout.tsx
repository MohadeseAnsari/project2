import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/vazirmatn";
import "@/styles/globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { siteConfig } from "@/content/site";
import { iransans } from "@/lib/fonts";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "تترا؛ از داده تا تصمیم",
    template: "%s | تترا",
  },
  description: siteConfig.description,
  applicationName: "تترا",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "تترا",
    title: "تترا؛ از داده تا تصمیم",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "تترا؛ از داده تا تصمیم",
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

const noscriptRevealFix = `.reveal[data-reveal-visible="false"]{opacity:1!important;transform:none!important}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={iransans.variable}>
      <head>
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noscriptRevealFix }} />
        </noscript>
      </head>
      <body className="min-h-dvh bg-white font-sans text-ink-700 antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

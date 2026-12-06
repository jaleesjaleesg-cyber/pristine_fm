import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL, company } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactDock } from "@/components/layout/ContactDock";
import { Providers } from "@/components/providers/Providers";
import { CookieConsent } from "@/components/consent/CookieConsent";
import { consentBootstrap } from "@/components/consent/consent-script";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

/* Satoshi (Indian Type Foundry, via Fontshare; ITF Free Font License) is the
   primary sans typeface. */
const satoshi = localFont({
  src: "../fonts/satoshi.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  style: "normal",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Arial"],
});

const defaultDescription =
  "Hire a security guard from £17.90 per hour, or a patrol dog team with an SIA licensed, NASDU Level 2 handler. Free site risk assessment check and a tailored quote within 48 hours. SIA Approved Contractor, 24/7 control room.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "K9 Security Dog Units & Guarding | Pristine FM",
    template: "%s | Pristine FM",
  },
  description: defaultDescription,
  applicationName: company.name,
  authors: [{ name: company.legalName }],
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_GB",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Pristine FM – K9 & Security Services" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#131313",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-theme="1"
      data-mode="dark"
      style={{ colorScheme: "dark" }}
      className={satoshi.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentBootstrap }} />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="" />
      </head>
      <body className="min-h-dvh">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <Providers>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <ContactDock />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}

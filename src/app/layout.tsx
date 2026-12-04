import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL, company } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactDock } from "@/components/layout/ContactDock";
import { Providers } from "@/components/providers/Providers";
import { CookieConsent } from "@/components/consent/CookieConsent";
import { consentBootstrap } from "@/components/consent/consent-script";
import { ThemeProvider, themeBootstrap } from "@/components/theme/ThemeProvider";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

/* Satoshi (Indian Type Foundry, via Fontshare; ITF Free Font License) is the
   primary sans typeface across themes. */
const satoshi = localFont({
  src: "../fonts/satoshi.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  style: "normal",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Arial"],
});

/* Newsreader carries editorial display headlines in Theme 2 (Minimal) & Theme 5 (Heritage). */
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-editorial",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  fallback: ["Georgia", "Iowan Old Style", "Times New Roman", "serif"],
});

/* Plus Jakarta Sans carries crisp institutional headings in Theme 3 (Corporate). */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-corporate",
  weight: ["500", "600", "700", "800"],
  style: ["normal"],
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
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
      className={`${satoshi.variable} ${newsreader.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <script dangerouslySetInnerHTML={{ __html: consentBootstrap }} />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="" />
      </head>
      <body className="min-h-dvh">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <ThemeProvider>
          <Providers>
            <Header />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
            <ContactDock />
            <ThemeSwitcher />
            <CookieConsent />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Fraunces, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OrganizationJsonLd from "@/components/OrganizationJsonLd";
import WhatsAppButton from "@/components/WhatsAppButton";
import { organization } from "@/lib/organization";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(organization.siteUrl),
  title: {
    default: `${organization.name} | Caring for Vulnerable Children and Older People in Nigeria`,
    template: `%s | ${organization.name}`,
  },
  description: organization.tagline,
  keywords: [
    "Nuvia Haven",
    "charity foundation Nigeria",
    "vulnerable children",
    "older people care",
    "street children",
    "nonprofit Nigeria",
    "education Nigeria",
    "charity Ibadan",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: organization.siteUrl,
    siteName: organization.name,
    title: organization.name,
    description: organization.tagline,
    images: [{ url: `${organization.siteUrl}/logo.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: organization.name,
    description: organization.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${workSans.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-[10000] focus:bg-ink focus:text-white focus:px-6 focus:py-4 focus:font-semibold"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
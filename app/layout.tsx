import type { Metadata } from "next";
import { Changa, Libre_Franklin } from "next/font/google";
import "./globals.css";

const changa = Changa({
  variable: "--font-changa",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const libreFranklin = Libre_Franklin({
  variable: "--font-libre-franklin",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Just-in-Time Sprinkler Repair & Handyman | Merced, CA — 24/7 Service",
  description:
    "Merced's trusted sprinkler repair and handyman expert. Matthew provides same-day service for residential, commercial, and agricultural clients. Honest pricing. Available 24/7, 365 days a year. Call (209) 446-3848.",
  keywords:
    "sprinkler repair Merced, irrigation repair Merced CA, handyman Merced, sprinkler valve replacement, irrigation installation, 24/7 sprinkler repair",
  openGraph: {
    title: "Just-in-Time Sprinkler Repair & Handyman | Merced, CA",
    description:
      "Same-day sprinkler repair and handyman services in Merced, CA. Residential, commercial, and agricultural. Honest pricing. Available 24/7.",
    type: "website",
    locale: "en_US",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Just-in-Time Sprinkler Repair and Handyman Service",
  description:
    "Sprinkler repair and handyman service in Merced, CA. Residential, commercial, and agricultural clients. Available 24/7, 365 days a year.",
  telephone: "(209) 446-3848",
  email: "Justintimesprinkler@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "602 Elise Ct",
    addressLocality: "Merced",
    addressRegion: "CA",
    postalCode: "95340",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "37.3022",
    longitude: "-120.4830",
  },
  url: "https://just-in-time-sprinkler-repair-and-handyman-service.vercel.app",
  openingHours: "Mo-Su 00:00-23:59",
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "38",
  },
  sameAs: ["https://www.facebook.com/justintimemerced"],
  areaServed: {
    "@type": "City",
    name: "Merced",
    containedIn: {
      "@type": "State",
      name: "California",
    },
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
      className={`${changa.variable} ${libreFranklin.variable}`}
      style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

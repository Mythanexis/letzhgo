import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import { FAQ_ITEMS } from "@/lib/constants";
import Footer from "@/components/Footer";
import PromoPopup from "@/components/PromoPopup";
import PosterPopup from "@/components/PosterPopup";
import SmoothScroll from "@/components/SmoothScroll";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import { ScrollAnimProvider } from "@/hooks/useScrollAnim";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#0144DC",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://letzhgo.ch"),
  title: {
    default: "Fahrschule Zürich | Let'ZHgo",
    template: "%s | Let'ZHgo",
  },
  description:
    "Deine Fahrschule in Zürich: Fahrstunden, Nothelferkurs, Verkehrskunde und Motorrad-Grundkurs. Professionelle Ausbildung mit erfahrenen Fahrlehrern. Jetzt anmelden!",
  applicationName: "Let'ZHgo",
  authors: [{ name: "Let'ZHgo Fahrschule", url: "https://letzhgo.ch" }],
  creator: "Let'ZHgo Fahrschule",
  publisher: "Let'ZHgo Fahrschule",
  alternates: {
    canonical: "/",
    languages: {
      "de-CH": "/",
      "x-default": "/",
    },
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Fahrschule Zürich | Let'ZHgo",
    description:
      "Deine Fahrschule in Zürich: Fahrstunden, Nothelferkurs, Verkehrskunde und Motorrad-Grundkurs.",
    url: "https://letzhgo.ch",
    siteName: "Let'ZHgo",
    locale: "de_CH",
    type: "website",
    images: [
      {
        url: "https://letzhgo.ch/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Let'ZHgo Fahrschule Zürich – Führerschein mit Profis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fahrschule Zürich | Let'ZHgo",
    description:
      "Deine Fahrschule in Zürich: Fahrstunden, Nothelferkurs, Verkehrskunde und Motorrad-Grundkurs. Jetzt anmelden!",
    images: ["https://letzhgo.ch/images/og-image.webp"],
  },
  category: "education",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://letzhgo.ch/#organization",
  name: "Let'ZHgo",
  alternateName: "Let'ZHgo Fahrschule",
  description:
    "Deine Fahrschule in Zürich: Fahrstunden, Nothelferkurs, Verkehrskunde und Motorrad-Grundkurs.",
  url: "https://letzhgo.ch",
  telephone: "+41433001455",
  email: "info@letzhgo.ch",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Binzmühlestrasse 15",
    addressLocality: "Zürich",
    postalCode: "8050",
    addressRegion: "ZH",
    addressCountry: "CH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.4125,
    longitude: 8.5439,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "16:00",
    },
  ],
  priceRange: "CHF 90–570",
  currenciesAccepted: "CHF",
  paymentAccepted: "Cash, Credit Card, TWINT, Bank Transfer",
  hasMap: "https://www.google.com/maps/place/Binzm%C3%BChlestrasse+15,+8050+Z%C3%BCrich",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    worstRating: "1",
    reviewCount: 20000,
  },
  image: "https://letzhgo.ch/images/letzhgo-hero.webp",
  logo: "https://letzhgo.ch/images/logo.png",
  sameAs: [
    "https://www.instagram.com/letzhgo_fahrschule/",
    "https://www.tiktok.com/@letzhgo",
  ],
  areaServed: [
    { "@type": "City", name: "Zürich" },
    { "@type": "City", name: "Oerlikon" },
    { "@type": "City", name: "Rümlang" },
    { "@type": "City", name: "Bülach" },
    { "@type": "City", name: "Horgen" },
    { "@type": "City", name: "Regensdorf" },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://letzhgo.ch/#website",
  url: "https://letzhgo.ch",
  name: "Let'ZHgo",
  inLanguage: "de-CH",
  publisher: { "@id": "https://letzhgo.ch/#organization" },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://letzhgo.ch/blogs?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de-CH" className={`${onest.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link rel="dns-prefetch" href="https://app1.edoobox.com" />
        <link rel="preload" as="image" href="/images/logo.png" fetchPriority="high" />
        <Script
          id="gtag-lib"
          src="https://www.googletagmanager.com/gtag/js?id=G-NVK0S8VVX8"
          strategy="afterInteractive"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-NVK0S8VVX8');`,
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        <Script
          id="schema-local-business"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <Script
          id="schema-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqPageSchema),
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-white/80 focus:ring-offset-2 focus:ring-offset-accent"
        >
          Zum Inhalt springen
        </a>
        <SmoothScroll />
        <Navbar />
        <main id="main" className="flex-1 overflow-x-clip">
          <ScrollAnimProvider>{children}</ScrollAnimProvider>
        </main>
        <Footer />
        <StickyWhatsApp />
        <PromoPopup />
        <PosterPopup />
      </body>
    </html>
  );
}

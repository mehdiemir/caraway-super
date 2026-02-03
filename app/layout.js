import "./globals.css";

const siteName = "CARAWAY";
const siteTitle = "Cash for Cars Brisbane | CARAWAY";
const siteDescription =
  "CARAWAY provides cash for cars Brisbane with free towing, same-day pickup, and an instant offer. Serving Brisbane, Gold Coast, Ipswich, Logan, and Redlands.";
const siteUrl = "https://caraway.au";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | CARAWAY",
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName }],
  generator: "Next.js",
  keywords: [
    "cash for cars brisbane",
    "cash for cars Brisbane",
    "cash for cars gold coast",
    "cash for cars ipswich",
    "cash for cars logan",
    "cash for cars redlands",
    "sell my car Brisbane",
    "car removal Brisbane",
    "scrap car Brisbane",
    "junk car removal Brisbane",
    "car buyers Brisbane",
    "sell car for cash Brisbane",
    "free car removal Brisbane",
    "same day car removal",
    "instant cash for cars",
    "instant offer",
    "cash for unwanted cars",
    "cash for old cars Brisbane",
    "cash for damaged cars",
    "car wreckers Brisbane",
    "sell my ute Brisbane",
    "sell my 4WD Brisbane",
    "cash for trucks Brisbane",
    "Brisbane car removal service",
    "we buy any car Brisbane",
    "CARAWAY",
  ],
  referrer: "origin-when-cross-origin",
  creator: siteName,
  publisher: siteName,
  formatDetection: {
    email: false,
    address: false,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: siteName,
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "CARAWAY - Cash for Cars Brisbane",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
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
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
  category: "automotive",
  classification: "Car Removal Service",
};

export const viewport = {
  themeColor: "#8B1538",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU">
      <head>
        {/* Preload critical hero image for better LCP */}
        <link
          rel="preload"
          as="image"
          href="/hero-bg.jpg"
          fetchPriority="high"
        />
        {/* DNS prefetch for any external API calls */}
        <link rel="dns-prefetch" href="//caraway.au" />
      </head>
      <body>{children}</body>
    </html>
  );
}

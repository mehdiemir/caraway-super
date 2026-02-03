import dynamic from "next/dynamic";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import SiteLayout from "./components/SiteLayout";

// Lazy load below-fold components to reduce initial JS bundle
const CashForCarsBrisbane = dynamic(() => import("./components/CashForCarsBrisbane"));
const InstantOffer = dynamic(() => import("./components/InstantOffer"));
const Services = dynamic(() => import("./components/Services"));
const Areas = dynamic(() => import("./components/Areas"));
const Benefits = dynamic(() => import("./components/Benefits"));
const Reviews = dynamic(() => import("./components/Reviews"));
const Faq = dynamic(() => import("./components/Faq"));
const Cta = dynamic(() => import("./components/Cta"));

const siteUrl = "https://caraway.au";

// LocalBusiness Schema
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#organization`,
  name: "CARAWAY",
  alternateName: "CARAWAY Cash for Cars",
  description:
    "CARAWAY provides cash for cars Brisbane with free towing and same-day pickup across Greater Brisbane, the Gold Coast, Ipswich, Logan, and Redlands.",
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  image: `${siteUrl}/opengraph-image`,
  telephone: "+61481438444",
  email: "info@caraway.au",
  address: {
    "@type": "PostalAddress",
    streetAddress: "20 Bonemill Rd",
    addressLocality: "Runcorn",
    addressRegion: "QLD",
    addressCountry: "AU",
  },
  areaServed: [
    { "@type": "City", name: "Brisbane" },
    { "@type": "City", name: "Gold Coast" },
    { "@type": "City", name: "Ipswich" },
    { "@type": "AdministrativeArea", name: "Logan" },
    { "@type": "AdministrativeArea", name: "Redlands" },
  ],
};

// FAQ Schema
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How quickly can you pick up my car in Brisbane?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We offer same-day car pickup across Brisbane and surrounding regions when available. Contact us with your suburb and we'll confirm the earliest available time slot for your free car removal.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get an instant offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Share your vehicle details and we'll provide an instant offer based on the information you send us.",
      },
    },
    {
      "@type": "Question",
      name: "What affects my instant offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your car's make, model, year, condition, and location influence the offer. Accurate details help us give the most precise offer.",
      },
    },
    {
      "@type": "Question",
      name: "Do you buy cars without registration in Brisbane?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we buy unregistered, damaged, and non-running vehicles throughout Brisbane. We provide free towing for all cars regardless of condition or registration status.",
      },
    },
    {
      "@type": "Question",
      name: "How do I get paid cash for my car?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We pay by cash or instant bank transfer at the time of pickup. Once your vehicle is inspected, you receive payment on the spot before we tow the car away.",
      },
    },
    {
      "@type": "Question",
      name: "Are there any hidden fees for cash for cars Brisbane?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No hidden fees. Our cash for cars quotes include free towing, removal, and paperwork assistance. The amount we quote is exactly what you receive.",
      },
    },
  ],
};

// Service Schema
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Cash for Cars",
  name: "CARAWAY Cash for Cars Brisbane",
  description:
    "CARAWAY provides cash for cars in Brisbane. We buy all vehicles including cars, utes, 4WDs, vans, and trucks in any condition with instant offer options, instant payment, and free towing.",
  provider: {
    "@type": "LocalBusiness",
    name: "CARAWAY",
  },
  areaServed: {
    "@type": "City",
    name: "Brisbane",
  },
};

// WebSite Schema for sitelinks search
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CARAWAY",
  alternateName: "CARAWAY Cash for Cars",
  url: siteUrl,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${siteUrl}/areas/{search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

// BreadcrumbList Schema
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
  ],
};

export default function Home() {
  return (
    <SiteLayout>
      <main id="top">
        <Hero />
        <CashForCarsBrisbane />
        <HowItWorks />
        <InstantOffer />
        <Services />
        <Areas />
        <Benefits />
        <Reviews />
        <Faq />
        <Cta />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
    </SiteLayout>
  );
}

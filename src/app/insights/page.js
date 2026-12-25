import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Calibro Journal: Guides for Specifiers",
  description:
    "Guides for architects and interior designers on bespoke furniture, joinery and FF&E in the UAE: lead times, value engineering and shop drawings.",
  robots: "noindex,follow",
  alternates: {
    canonical: "https://calibro.ae/insights",
    languages: {
      "en-AE": "https://calibro.ae/insights",
      "x-default": "https://calibro.ae/insights",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Calibro Journal: Guides for Specifiers",
    description:
      "Written from Calibro's own process: lead times, value engineering, shop drawings and specification for UAE projects.",
    url: "https://calibro.ae/insights",
    type: "website",
    siteName: "Calibro",
    locale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-process.jpg",
        width: 1200,
        height: 630,
        alt: "Line tracing of the Il Primo penthouse living room, the stand-in for the shop drawing",
      },
    ],
  },
};

export default function InsightsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"CollectionPage","@id":"https://calibro.ae/insights#page","url":"https://calibro.ae/insights","name":"Calibro Journal: Guides for Specifiers","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/insights#crumbs"}},{"@type":"BreadcrumbList","@id":"https://calibro.ae/insights#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Journal","item":"https://calibro.ae/insights"}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

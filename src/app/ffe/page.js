import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Contract Furniture & FF&E Procurement in Dubai | Calibro",
  description:
    "Contract furniture and FF&E packages for residences, receptions, workplaces and hotels in the UAE: pieces made to drawing, procured items, one contract.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/ffe",
    languages: {
      "en-AE": "https://calibro.ae/ffe",
      "ar-AE": "https://calibro.ae/ar/ffe",
      "x-default": "https://calibro.ae/ffe",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Contract Furniture & FF&E Procurement in Dubai | Calibro",
    description:
      "One FF&E package: bespoke pieces made to the designer's drawings, specified items procured and checked, delivered to one programme under one contract.",
    url: "https://calibro.ae/ffe",
    type: "website",
    siteName: "Calibro",
    locale: "en_AE",
    alternateLocale: "ar_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-ffe.jpg",
        width: 1200,
        height: 630,
        alt: "Secondary reception at SO/ Uptown Tower furnished by Calibro",
      },
    ],
  },
};

export default function FfePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/ffe#page","url":"https://calibro.ae/ffe","name":"Contract Furniture & FF&E Procurement in Dubai | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/ffe#crumbs"},"mainEntity":{"@id":"https://calibro.ae/ffe#service"}},{"@type":"Service","@id":"https://calibro.ae/ffe#service","serviceType":"Contract furniture and FF&E supply and procurement","name":"Contract FF&E","alternateName":["Contract furniture","Hospitality furniture","FF&E procurement"],"url":"https://calibro.ae/ffe","provider":{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","url":"https://calibro.ae/"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"audience":{"@type":"BusinessAudience","name":"Interior designers, fit-out contractors, developers, hotel owners and operators"},"description":"Calibro is an FF&E supplier and procurement partner in Dubai: it supplies contract furniture and complete FF&E packages across the UAE: bespoke pieces made to the designer\'s drawings, specified items procured and checked, all delivered to one programme under one contract. Typical scopes are private residences and penthouses, building receptions, workplaces and hotel public areas.","hasOfferCatalog":{"@type":"OfferCatalog","name":"Contract FF&E","itemListElement":[{"@type":"Offer","itemOffered":{"@type":"Service","name":"Bespoke loose furniture made to drawing"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Procurement of specified furniture, lighting and accessories"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Specification review and approved alternatives"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Consolidation, inspection, delivery and installation"}}]}},{"@type":"BreadcrumbList","@id":"https://calibro.ae/ffe#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Contract FF&E","item":"https://calibro.ae/ffe"}]},{"@type":"FAQPage","@id":"https://calibro.ae/ffe#faq","mainEntity":[{"@type":"Question","name":"What is the difference between FF&E and OS&E?","acceptedAnswer":{"@type":"Answer","text":"FF&E is furniture, fixtures and equipment: the loose furniture, fixed joinery, lighting, artwork and accessories that furnish a space. OS&E is operating supplies and equipment: the linen, tableware, housekeeping and back-of-house items a hotel runs on. Calibro supplies FF&E; OS&E is included only when a project agrees it."}},{"@type":"Question","name":"Who holds the contract for an FF&E package?","acceptedAnswer":{"@type":"Answer","text":"Calibro. Bespoke pieces and procured items sit under one contract and one programme, so there is one point of responsibility for specification, delivery, installation and snagging."}},{"@type":"Question","name":"Can you procure items from the designer\'s specification?","acceptedAnswer":{"@type":"Answer","text":"Yes. Specified items are sourced as named. Where a specified item is unavailable or outside budget, an alternative is proposed with samples or data sheets for the designer\'s written approval."}},{"@type":"Question","name":"Do you supply hotel FF&E?","acceptedAnswer":{"@type":"Answer","text":"Yes, for public areas and receptions, with contract-grade construction, fire-rated foams and fabrics where the project specifies them, and mock-up pieces for approval before rollout. Calibro\'s hospitality references to date are receptions and lobbies; guestroom programmes are quoted project by project."}}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Value Engineering for Furniture & FF&E | Calibro",
  description:
    "Cutting the cost of a furniture or FF&E package without changing what the client sees: substrates, construction, hardware and logistics, each approved.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/value-engineering",
    languages: {
      "en-AE": "https://calibro.ae/value-engineering",
      "x-default": "https://calibro.ae/value-engineering",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Value Engineering for Furniture & FF&E | Calibro",
    description:
      "Value engineering that keeps the design intent: the cost comes out of what does not show, and every change is approved in writing.",
    url: "https://calibro.ae/value-engineering",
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

export default function ValueEngineeringPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/value-engineering#page","url":"https://calibro.ae/value-engineering","name":"Value Engineering for Furniture & FF&E | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/value-engineering#crumbs"},"mainEntity":{"@id":"https://calibro.ae/value-engineering#service"}},{"@type":"Service","@id":"https://calibro.ae/value-engineering#service","serviceType":"Value engineering for furniture and FF&E","name":"Value engineering","url":"https://calibro.ae/value-engineering","provider":{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","url":"https://calibro.ae/"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"description":"Value engineering at Calibro changes what does not show: substrates, construction methods, hardware, material yield and logistics. The visible design, the finishes and the proportions stay as drawn, and every proposed change is submitted to the designer for written approval before it is made."},{"@type":"BreadcrumbList","@id":"https://calibro.ae/value-engineering#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Value engineering","item":"https://calibro.ae/value-engineering"}]},{"@type":"FAQPage","@id":"https://calibro.ae/value-engineering#faq","mainEntity":[{"@type":"Question","name":"What is value engineering in furniture and FF&E?","acceptedAnswer":{"@type":"Answer","text":"Finding a way to build the same design for less, or faster, by changing how a piece is made rather than how it looks: the substrate under a veneer, the construction of a frame, the hardware, how material is cut from a sheet, how pieces are packed and delivered."}},{"@type":"Question","name":"Will value engineering change the look of the design?","acceptedAnswer":{"@type":"Answer","text":"Not at Calibro. The visible design, the finishes and the proportions stay as drawn. Changes are confined to what the client cannot see or touch, and each one is submitted to the designer for written approval before it is made."}},{"@type":"Question","name":"When should value engineering happen?","acceptedAnswer":{"@type":"Answer","text":"At the drawings review, before the quotation is fixed. A value-engineering register issued with the quotation lists each proposed change, its saving and its effect, so the designer and client decide with the numbers in front of them."}}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

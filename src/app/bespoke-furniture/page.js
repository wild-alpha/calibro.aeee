import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Custom & Bespoke Furniture in Dubai | Calibro",
  description:
    "Custom and bespoke furniture made to your drawings in Dubai: sofas, seating, tables, beds and casegoods, with shop drawings and samples signed off first.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/bespoke-furniture",
    languages: {
      "en-AE": "https://calibro.ae/bespoke-furniture",
      "ar-AE": "https://calibro.ae/ar/bespoke-furniture",
      "x-default": "https://calibro.ae/bespoke-furniture",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Custom & Bespoke Furniture in Dubai | Calibro",
    description:
      "Loose furniture made to the designer's drawings: sofas, seating, tables, beds and casegoods, produced in audited UAE partner workshops and installed by Calibro.",
    url: "https://calibro.ae/bespoke-furniture",
    type: "website",
    siteName: "Calibro",
    locale: "en_AE",
    alternateLocale: "ar_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-bespoke-furniture.jpg",
        width: 1200,
        height: 630,
        alt: "Bespoke lounge chair in the Il Primo penthouse, made by Calibro",
      },
    ],
  },
};

export default function BespokeFurniturePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/bespoke-furniture#page","url":"https://calibro.ae/bespoke-furniture","name":"Custom & Bespoke Furniture in Dubai | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/bespoke-furniture#crumbs"},"mainEntity":{"@id":"https://calibro.ae/bespoke-furniture#service"}},{"@type":"Service","@id":"https://calibro.ae/bespoke-furniture#service","serviceType":"Bespoke and custom furniture manufacturing","name":"Bespoke furniture","alternateName":["Custom furniture","Custom-made furniture","Made-to-order furniture"],"url":"https://calibro.ae/bespoke-furniture","provider":{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","url":"https://calibro.ae/"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"audience":{"@type":"BusinessAudience","name":"Architects, interior designers, fit-out contractors, developers and private clients"},"description":"Calibro makes bespoke and custom furniture for architects, interior designers and their clients in Dubai and the UAE: sofas and seating, dining and coffee tables, beds and headboards, consoles and casegoods. Each piece is detailed in a shop drawing, sampled in the specified finishes and, for critical items, prototyped, then produced in an audited UAE partner workshop and installed by Calibro.","hasOfferCatalog":{"@type":"OfferCatalog","name":"Bespoke furniture","itemListElement":[{"@type":"Offer","itemOffered":{"@type":"Service","name":"Upholstered seating: sofas, armchairs, banquettes, dining chairs"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Tables and casegoods: dining, coffee and side tables, consoles, cabinets"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Beds and headboards"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Feature pieces: bars, display units, reception furniture"}}]}},{"@type":"BreadcrumbList","@id":"https://calibro.ae/bespoke-furniture#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Bespoke furniture","item":"https://calibro.ae/bespoke-furniture"}]},{"@type":"FAQPage","@id":"https://calibro.ae/bespoke-furniture#faq","mainEntity":[{"@type":"Question","name":"Do you make single pieces or whole packages?","acceptedAnswer":{"@type":"Answer","text":"Both. Calibro makes a single feature piece to a designer\'s drawing and complete furniture packages for a residence, a reception or a workplace, coordinated under one programme."}},{"@type":"Question","name":"What do you need from a designer to quote?","acceptedAnswer":{"@type":"Answer","text":"Drawings of each piece (plans, elevations and sections, or a clear reference image with dimensions), a finishes schedule or specification, quantities and the programme. A BOQ helps but is not required. Calibro replies with questions, then an itemised quotation."}},{"@type":"Question","name":"Can you match a specified fabric, leather or veneer?","acceptedAnswer":{"@type":"Answer","text":"Yes. Specified materials are sourced as named, or a matched alternative is proposed with a physical sample for the designer\'s written approval. Nothing is substituted without that approval."}},{"@type":"Question","name":"Do you prototype before production?","acceptedAnswer":{"@type":"Answer","text":"For critical pieces, yes. A prototype or first-off is reviewed against the shop drawing and the approved samples before the rest of the order is made."}},{"@type":"Question","name":"Where is the furniture made?","acceptedAnswer":{"@type":"Answer","text":"In audited partner workshops in the UAE, chosen for the materials and scale of each project. Calibro does not own a factory; it owns the shop drawings, the supervision, the hold-point inspections and the release decision."}}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

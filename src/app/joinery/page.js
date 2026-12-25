import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Bespoke Joinery for Interiors in Dubai | Calibro",
  description:
    "Wardrobes, panelling, vanities, media walls and reception desks detailed to the interior, made in audited UAE partner workshops and installed by Calibro.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/joinery",
    languages: {
      "en-AE": "https://calibro.ae/joinery",
      "ar-AE": "https://calibro.ae/ar/joinery",
      "x-default": "https://calibro.ae/joinery",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Bespoke Joinery for Interiors in Dubai | Calibro",
    description:
      "Fixed joinery for residences, receptions and workplaces: surveyed, detailed in shop drawings, sampled, produced in audited UAE partner workshops and installed by Calibro.",
    url: "https://calibro.ae/joinery",
    type: "website",
    siteName: "Calibro",
    locale: "en_AE",
    alternateLocale: "ar_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-joinery.jpg",
        width: 1200,
        height: 630,
        alt: "Bespoke curved vanity unit and glazed wardrobe joinery in a Grand Bleu Tower 1 residence",
      },
    ],
  },
};

export default function JoineryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/joinery#page","url":"https://calibro.ae/joinery","name":"Bespoke Joinery for Interiors in Dubai | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/joinery#crumbs"},"mainEntity":{"@id":"https://calibro.ae/joinery#service"}},{"@type":"Service","@id":"https://calibro.ae/joinery#service","serviceType":"Bespoke joinery","name":"Joinery","url":"https://calibro.ae/joinery","provider":{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","url":"https://calibro.ae/"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"audience":{"@type":"BusinessAudience","name":"Architects, interior designers, fit-out contractors and developers"},"description":"Calibro delivers fixed joinery for residences, receptions and workplaces in Dubai and the UAE: wardrobes and dressing rooms, wall and ceiling panelling, vanities, media walls and reception desks. It surveys, details shop drawings against site dimensions, samples finishes, produces in audited partner workshops and installs.","hasOfferCatalog":{"@type":"OfferCatalog","name":"Joinery","itemListElement":[{"@type":"Offer","itemOffered":{"@type":"Service","name":"Wardrobes and dressing rooms"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Wall and ceiling panelling"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Vanities and bathroom joinery"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Media walls and shelving"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Reception desks and feature counters"}}]}},{"@type":"BreadcrumbList","@id":"https://calibro.ae/joinery#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Joinery","item":"https://calibro.ae/joinery"}]},{"@type":"FAQPage","@id":"https://calibro.ae/joinery#faq","mainEntity":[{"@type":"Question","name":"Do you survey the site before making joinery?","acceptedAnswer":{"@type":"Answer","text":"Yes. Fixed joinery is detailed against a site survey, not the architectural drawing alone, so wardrobes, panelling and vanities meet the walls, floors and services as built. Where the site is not ready, the shop drawings carry the tolerances and the survey follows before production."}},{"@type":"Question","name":"Can you work as a joinery subcontractor to a fit-out contractor?","acceptedAnswer":{"@type":"Answer","text":"Yes. Calibro supplies and installs joinery and loose furniture as one package under the contractor\'s programme, with shop drawings submitted for the designer\'s approval and hold points agreed with the contractor."}},{"@type":"Question","name":"Which finishes can be specified?","acceptedAnswer":{"@type":"Answer","text":"Natural and reconstituted veneers, stains, oils and lacquers, laminates, stone tops, metal trims and integrated lighting. Each finish is sampled in the specified reference and approved before production."}},{"@type":"Question","name":"Where is the joinery made?","acceptedAnswer":{"@type":"Answer","text":"In audited partner workshops in the UAE, chosen for the project. Calibro details, supervises, inspects at hold points and installs; it does not own a factory."}}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

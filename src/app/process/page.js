import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "The Calibro Process: Drawing to Installation in 6 Steps",
  description:
    "How a Calibro project runs: drawings review, shop drawings, samples, production in audited UAE partner workshops, hold-point checks and installation.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/process",
    languages: {
      "en-AE": "https://calibro.ae/process",
      "ar-AE": "https://calibro.ae/ar/process",
      "x-default": "https://calibro.ae/process",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "The Calibro Process: Drawing to Installation in 6 Steps",
    description:
      "Six steps, each ending in a sign-off. Nothing is made, and nothing is substituted, without the designer's written approval.",
    url: "https://calibro.ae/process",
    type: "website",
    siteName: "Calibro",
    locale: "en_AE",
    alternateLocale: "ar_AE",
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

export default function ProcessPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/process#page","url":"https://calibro.ae/process","name":"The Calibro Process: Drawing to Installation in 6 Steps","isPartOf":{"@id":"https://calibro.ae/#site"},"about":{"@id":"https://calibro.ae/#org"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/process#crumbs"},"description":"Every Calibro project follows the same six steps: drawings review, shop drawings, samples and prototypes, production, quality control and installation. Each step ends in a sign-off."},{"@type":"BreadcrumbList","@id":"https://calibro.ae/process#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Process","item":"https://calibro.ae/process"}]},{"@type":"FAQPage","@id":"https://calibro.ae/process#faq","mainEntity":[{"@type":"Question","name":"How long does a bespoke furniture project take?","acceptedAnswer":{"@type":"Answer","text":"The lead time depends on the size of the package, the materials and the approvals. The programme is agreed at order, with the hold points marked, and tracked against the approvals as the project runs. Ask for a programme with your quotation."}},{"@type":"Question","name":"Can the design change after the order?","acceptedAnswer":{"@type":"Answer","text":"Yes, before the relevant hold point. A change is priced and programmed, and made only once the designer has approved it in writing. Nothing is substituted without that approval."}},{"@type":"Question","name":"What is a hold point?","acceptedAnswer":{"@type":"Answer","text":"A stage at which production stops until an inspection is passed or a sign-off is given: approved shop drawings, approved samples, a first-off or prototype, in-production checks, the pre-delivery release and the installation snag list."}},{"@type":"Question","name":"Who installs the furniture?","acceptedAnswer":{"@type":"Answer","text":"Calibro\'s installation team, coordinated with the main contractor or the client\'s site team, with a snag list closed at handover."}}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "How Calibro Furniture Is Made: Audited UAE Workshops",
  description:
    "Calibro has no factory: production runs in audited UAE partner workshops chosen per project, under Calibro's shop drawings, supervision and inspections.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/production",
    languages: {
      "en-AE": "https://calibro.ae/production",
      "x-default": "https://calibro.ae/production",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "How Calibro Furniture Is Made: Audited UAE Workshops",
    description:
      "Calibro does not own a factory. It owns the drawings, the supervision, the hold-point inspections and the release decision.",
    url: "https://calibro.ae/production",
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

export default function ProductionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/production#page","url":"https://calibro.ae/production","name":"How Calibro Furniture Is Made: Audited UAE Workshops","isPartOf":{"@id":"https://calibro.ae/#site"},"about":{"@id":"https://calibro.ae/#org"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/production#crumbs"},"description":"Calibro does not own a factory. Production is placed with audited partner workshops in the UAE, selected for each project\'s materials, scale and programme. Calibro owns the shop drawings, the supervision, the hold-point inspections and the release decision."},{"@type":"BreadcrumbList","@id":"https://calibro.ae/production#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Production","item":"https://calibro.ae/production"}]},{"@type":"FAQPage","@id":"https://calibro.ae/production#faq","mainEntity":[{"@type":"Question","name":"Why doesn\'t Calibro own a factory?","acceptedAnswer":{"@type":"Answer","text":"Because no single workshop is the best at everything. A penthouse package needs upholstery, veneered casegoods, stone, metalwork and lacquer finishing at the same standard; Calibro places each scope with the audited partner workshop best equipped for it, and keeps the engineering, supervision, inspection and responsibility in one place."}},{"@type":"Question","name":"How is a partner workshop audited?","acceptedAnswer":{"@type":"Answer","text":"Against Calibro\'s criteria for machinery and capacity, materials handling and storage, finishing facilities, quality procedures and records, health and safety, and programme reliability."}},{"@type":"Question","name":"Who inspects the work?","acceptedAnswer":{"@type":"Answer","text":"Calibro, at six hold points: approved shop drawings, approved samples, the first-off or prototype, in-production checks, the pre-delivery release and the installation snag list. Each piece is scored out of 100 at release and leaves the workshop only at 90 or above."}},{"@type":"Question","name":"Can a client visit the workshop?","acceptedAnswer":{"@type":"Answer","text":"Yes, by arrangement, for prototype reviews and in-production inspections. Calibro accompanies every visit."}}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "For Interior Designers & Architects | Calibro",
  description:
    "How designers work with Calibro: what to send, how shop drawings and samples are approved, how value engineering stays in your control, and your credit.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/for/interior-designers",
    languages: {
      "en-AE": "https://calibro.ae/for/interior-designers",
      "x-default": "https://calibro.ae/for/interior-designers",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title:
      "Working with Calibro: a guide for interior designers and architects",
    description:
      "Your drawing is the contract. What to send, what comes back, how approvals and changes work, and how your design is credited.",
    url: "https://calibro.ae/for/interior-designers",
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

export default function ForInteriorDesignersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/for/interior-designers#page","url":"https://calibro.ae/for/interior-designers","name":"For Interior Designers & Architects | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"about":{"@id":"https://calibro.ae/#org"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/for/interior-designers#crumbs"},"audience":{"@type":"BusinessAudience","name":"Interior designers and architects"},"description":"How architects and interior designers work with Calibro: what to send, what comes back, how shop drawings and samples are approved, how value engineering is controlled, confidentiality and credit."},{"@type":"BreadcrumbList","@id":"https://calibro.ae/for/interior-designers#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"For interior designers","item":"https://calibro.ae/for/interior-designers"}]},{"@type":"FAQPage","@id":"https://calibro.ae/for/interior-designers#faq","mainEntity":[{"@type":"Question","name":"Will Calibro change my design to make it cheaper to build?","acceptedAnswer":{"@type":"Answer","text":"No. Value engineering at Calibro changes what does not show, and every proposed change is submitted to you in a register for written approval before it is made. Declined proposals are not built."}},{"@type":"Question","name":"Who owns the shop drawings?","acceptedAnswer":{"@type":"Answer","text":"The design stays yours. Calibro\'s shop drawings are produced for your project and submitted for your approval."}},{"@type":"Question","name":"Are my drawings kept confidential?","acceptedAnswer":{"@type":"Answer","text":"Yes. Drawings and specifications are shared only with the partner workshop producing the piece, under confidentiality, and Calibro publishes a project only with the client\'s and designer\'s consent, with the design credited to you."}},{"@type":"Question","name":"Can I visit the workshop during production?","acceptedAnswer":{"@type":"Answer","text":"Yes, by arrangement, for prototype reviews and in-production inspections. Calibro accompanies every visit."}}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

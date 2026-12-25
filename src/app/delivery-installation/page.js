import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Installation & Aftercare for Furniture in the UAE | Calibro",
  description:
    "Delivery, site installation, handover and aftercare for bespoke furniture and FF&E across the UAE, handled by Calibro as one point of responsibility.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/delivery-installation",
    languages: {
      "en-AE": "https://calibro.ae/delivery-installation",
      "x-default": "https://calibro.ae/delivery-installation",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Installation & Aftercare for Furniture in the UAE | Calibro",
    description:
      "Delivered, installed and looked after: one team from the workshop to the closed snag list, and aftercare once the space is in use.",
    url: "https://calibro.ae/delivery-installation",
    type: "website",
    siteName: "Calibro",
    locale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-home.jpg",
        width: 1200,
        height: 630,
        alt: "Living room of the Il Primo penthouse in Downtown Dubai with bespoke furniture made by Calibro",
      },
    ],
  },
};

export default function DeliveryInstallationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/delivery-installation#page","url":"https://calibro.ae/delivery-installation","name":"Installation & Aftercare for Furniture in the UAE | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/delivery-installation#crumbs"},"mainEntity":{"@id":"https://calibro.ae/delivery-installation#service"}},{"@type":"Service","@id":"https://calibro.ae/delivery-installation#service","serviceType":"Furniture delivery, installation and aftercare","name":"Installation and aftercare","url":"https://calibro.ae/delivery-installation","provider":{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","url":"https://calibro.ae/"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"description":"Calibro delivers, installs and hands over the furniture and joinery it makes and procures, across the UAE, with one team from the workshop to the closed snag list, and aftercare once the space is in use."},{"@type":"BreadcrumbList","@id":"https://calibro.ae/delivery-installation#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Installation and aftercare","item":"https://calibro.ae/delivery-installation"}]},{"@type":"FAQPage","@id":"https://calibro.ae/delivery-installation#faq","mainEntity":[{"@type":"Question","name":"Do you install the furniture yourselves?","acceptedAnswer":{"@type":"Answer","text":"Yes. Calibro\'s installation team delivers, positions, fixes and levels every piece, coordinated with the main contractor or the client\'s site team, and walks the snag list with you before handover."}},{"@type":"Question","name":"What does the site need to be ready for installation?","acceptedAnswer":{"@type":"Answer","text":"Finished floors, walls and ceilings in the rooms concerned, services in place where joinery connects to them, clear access for the pieces and a protected route from the loading point. Calibro confirms readiness before delivery and advises on sequencing."}},{"@type":"Question","name":"What aftercare does Calibro provide?","acceptedAnswer":{"@type":"Answer","text":"Care guidance for each finish at handover, and a single point of contact for adjustments and repairs once the space is in use. Warranty terms are confirmed for each project in the contract."}},{"@type":"Question","name":"Do you deliver outside Dubai?","acceptedAnswer":{"@type":"Answer","text":"Across the UAE."}}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

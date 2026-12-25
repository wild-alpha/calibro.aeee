import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Contact Calibro | Bespoke Furniture & FF&E, Dubai",
  description:
    "Send drawings, a BOQ or a sketch to Calibro in Dubai. We reply with questions, an approach and a timeline. WhatsApp +971 58 604 5588 or info@calibro.ae.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/contact",
    languages: {
      "en-AE": "https://calibro.ae/contact",
      "ar-AE": "https://calibro.ae/ar/contact",
      "x-default": "https://calibro.ae/contact",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Contact Calibro | Bespoke Furniture & FF&E, Dubai",
    description:
      "Send your drawings. Calibro replies with questions, an approach and a timeline.",
    url: "https://calibro.ae/contact",
    type: "website",
    siteName: "Calibro",
    locale: "en_AE",
    alternateLocale: "ar_AE",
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

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"ContactPage","@id":"https://calibro.ae/contact#page","url":"https://calibro.ae/contact","name":"Contact Calibro | Bespoke Furniture & FF&E, Dubai","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/contact#crumbs"},"mainEntity":{"@id":"https://calibro.ae/#studio"}},{"@type":"LocalBusiness","@id":"https://calibro.ae/#studio","name":"Calibro","parentOrganization":{"@id":"https://calibro.ae/#org"},"url":"https://calibro.ae/contact","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"image":"https://calibro.ae/img/og/calibro-home.jpg","hasMap":"https://www.google.com/maps/search/?api=1&query=47+Street+Jebel+Ali+Industrial+Area+Dubai"},{"@type":"BreadcrumbList","@id":"https://calibro.ae/contact#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Contact","item":"https://calibro.ae/contact"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Privacy Policy | Calibro",
  description:
    "How Calibro Furniture Trading FZE handles the personal data you send through calibro.ae: what is collected, why, how long it is kept and your rights.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/privacy-policy",
    languages: {
      "en-AE": "https://calibro.ae/privacy-policy",
      "x-default": "https://calibro.ae/privacy-policy",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Privacy Policy | Calibro",
    description:
      "How Calibro handles the personal data you send through calibro.ae.",
    url: "https://calibro.ae/privacy-policy",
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

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/privacy-policy#page","url":"https://calibro.ae/privacy-policy","name":"Privacy Policy | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"about":{"@id":"https://calibro.ae/#org"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/privacy-policy#crumbs"}},{"@type":"BreadcrumbList","@id":"https://calibro.ae/privacy-policy#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Privacy policy","item":"https://calibro.ae/privacy-policy"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

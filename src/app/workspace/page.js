import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Calibro Workspace: Client Sign-in | Calibro",
  description:
    "Calibro Workspace is the client portal for Calibro projects: register, upload drawings and documents, request a quotation and book a call with the studio.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/workspace",
    languages: {
      "en-AE": "https://calibro.ae/workspace",
      "x-default": "https://calibro.ae/workspace",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Calibro Workspace: Client Sign-in | Calibro",
    description:
      "Register, upload documents, request a quotation and book a call with the studio.",
    url: "https://calibro.ae/workspace",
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

export default function WorkspacePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/workspace#page","url":"https://calibro.ae/workspace","name":"Calibro Workspace: Client Sign-in | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"about":{"@id":"https://calibro.ae/#org"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/workspace#crumbs"}},{"@type":"BreadcrumbList","@id":"https://calibro.ae/workspace#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Workspace","item":"https://calibro.ae/workspace"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

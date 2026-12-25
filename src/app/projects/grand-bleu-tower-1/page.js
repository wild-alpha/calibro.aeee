import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Grand Bleu Tower 1 Furniture & Joinery, Dubai | Calibro",
  description:
    "Furniture and joinery for a 195 m² residence at Grand Bleu Tower 1, made by Calibro to WEDO Interiors' design: seating, a marble media wall, vanities.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/projects/grand-bleu-tower-1",
    languages: {
      "en-AE": "https://calibro.ae/projects/grand-bleu-tower-1",
      "x-default": "https://calibro.ae/projects/grand-bleu-tower-1",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Grand Bleu Tower 1, Emaar Beachfront: bespoke furniture by Calibro",
    description:
      "Furniture and joinery for a 195 m² residence at Grand Bleu Tower 1, made by Calibro to WEDO Interiors' design: seating, a marble media wall, vanities.",
    url: "https://calibro.ae/projects/grand-bleu-tower-1",
    type: "article",
    siteName: "Calibro",
    locale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-grand-bleu-tower-1.jpg",
        width: 1200,
        height: 630,
        alt: "Living room of a Grand Bleu Tower 1 residence with a bespoke white sofa, marble-clad media wall, shelving joinery and a brass ring pendant, made by Calibro",
      },
    ],
  },
};

export default function ProjectsGrandBleuTower1Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/projects/grand-bleu-tower-1#page","url":"https://calibro.ae/projects/grand-bleu-tower-1","name":"Grand Bleu Tower 1 Furniture & Joinery, Dubai | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/projects/grand-bleu-tower-1#crumbs"},"mainEntity":{"@id":"https://calibro.ae/projects/grand-bleu-tower-1#work"},"primaryImageOfPage":{"@id":"https://calibro.ae/projects/grand-bleu-tower-1#img1"}},{"@type":["CreativeWork","Project"],"@id":"https://calibro.ae/projects/grand-bleu-tower-1#work","name":"Grand Bleu Tower 1, Emaar Beachfront","url":"https://calibro.ae/projects/grand-bleu-tower-1","description":"Furniture and joinery for a 195 m² residence at Grand Bleu Tower 1, made by Calibro to WEDO Interiors\' design: seating, a marble media wall, vanities.","creator":{"@type":"Organization","name":"WEDO Interiors"},"contributor":{"@id":"https://calibro.ae/#org"},"locationCreated":{"@type":"Place","name":"Emaar Beachfront, Dubai","address":{"@type":"PostalAddress","addressLocality":"Dubai","addressCountry":"AE"}},"isPartOf":{"@id":"https://calibro.ae/projects#page"},"image":[{"@id":"https://calibro.ae/projects/grand-bleu-tower-1#img1"}],"producer":{"@id":"https://calibro.ae/#org"}},{"@type":"ImageObject","@id":"https://calibro.ae/projects/grand-bleu-tower-1#img1","contentUrl":"https://calibro.ae/img/grandbleu-living-2560.webp","width":2560,"height":1706,"caption":"Living room of a Grand Bleu Tower 1 residence with a bespoke white sofa, marble-clad media wall, shelving joinery and a brass ring pendant, made by Calibro","creditText":"Calibro","copyrightNotice":"© Calibro Furniture Trading FZE"},{"@type":"BreadcrumbList","@id":"https://calibro.ae/projects/grand-bleu-tower-1#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://calibro.ae/projects"},{"@type":"ListItem","position":3,"name":"Grand Bleu Tower 1","item":"https://calibro.ae/projects/grand-bleu-tower-1"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}},{"@type":"CollectionPage","@id":"https://calibro.ae/projects#page","url":"https://calibro.ae/projects"}]}',
        }}
      />
      <main id="main">
        <article>
          <HeroSection />
          <Body />
        </article>
      </main>
    </>
  );
}

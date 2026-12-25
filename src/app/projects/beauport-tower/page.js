import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Beauport Tower Residence Furniture, Dubai Marina | Calibro",
  description:
    "Bespoke furniture for a 202.4 m² residence at Beauport Tower, Dubai Marina, made by Calibro to M-Studio's design in veneers, stone, upholstery and metal.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/projects/beauport-tower",
    languages: {
      "en-AE": "https://calibro.ae/projects/beauport-tower",
      "x-default": "https://calibro.ae/projects/beauport-tower",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Beauport Tower, Dubai Marina: bespoke furniture by Calibro",
    description:
      "Bespoke furniture for a 202.4 m² residence at Beauport Tower, Dubai Marina, made by Calibro to M-Studio's design in veneers, stone, upholstery and metal.",
    url: "https://calibro.ae/projects/beauport-tower",
    type: "article",
    siteName: "Calibro",
    locale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-beauport-tower.jpg",
        width: 1200,
        height: 630,
        alt: "Living room of a Beauport Tower residence in Dubai Marina with bespoke furniture by Calibro",
      },
    ],
  },
};

export default function ProjectsBeauportTowerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/projects/beauport-tower#page","url":"https://calibro.ae/projects/beauport-tower","name":"Beauport Tower Residence Furniture, Dubai Marina | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/projects/beauport-tower#crumbs"},"mainEntity":{"@id":"https://calibro.ae/projects/beauport-tower#work"},"primaryImageOfPage":{"@id":"https://calibro.ae/projects/beauport-tower#img1"}},{"@type":["CreativeWork","Project"],"@id":"https://calibro.ae/projects/beauport-tower#work","name":"Beauport Tower, Dubai Marina","url":"https://calibro.ae/projects/beauport-tower","description":"Bespoke furniture for a 202.4 m² residence at Beauport Tower, Dubai Marina, made by Calibro to M-Studio\'s design in veneers, stone, upholstery and metal.","creator":{"@type":"Organization","name":"M-Studio"},"contributor":{"@id":"https://calibro.ae/#org"},"locationCreated":{"@type":"Place","name":"Beauport Tower, Dubai Marina","address":{"@type":"PostalAddress","addressLocality":"Dubai","addressCountry":"AE"}},"isPartOf":{"@id":"https://calibro.ae/projects#page"},"image":[{"@id":"https://calibro.ae/projects/beauport-tower#img1"}],"producer":{"@id":"https://calibro.ae/#org"}},{"@type":"ImageObject","@id":"https://calibro.ae/projects/beauport-tower#img1","contentUrl":"https://calibro.ae/img/beauport-living.webp","width":1080,"height":1410,"caption":"Living room of a Beauport Tower residence in Dubai Marina with bespoke furniture by Calibro","creditText":"Calibro","copyrightNotice":"© Calibro Furniture Trading FZE"},{"@type":"BreadcrumbList","@id":"https://calibro.ae/projects/beauport-tower#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://calibro.ae/projects"},{"@type":"ListItem","position":3,"name":"Beauport Tower","item":"https://calibro.ae/projects/beauport-tower"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}},{"@type":"CollectionPage","@id":"https://calibro.ae/projects#page","url":"https://calibro.ae/projects"}]}',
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

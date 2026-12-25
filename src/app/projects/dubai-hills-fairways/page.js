import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Dubai Hills Fairways Villa Furniture | Calibro",
  description:
    "Bespoke furniture for a 1,502 m² villa at Fairways, Dubai Hills Estate, made by Calibro to Jadex Studio's design: every piece drawn for the house.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/projects/dubai-hills-fairways",
    languages: {
      "en-AE": "https://calibro.ae/projects/dubai-hills-fairways",
      "x-default": "https://calibro.ae/projects/dubai-hills-fairways",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title:
      "Dubai Hills Fairways, Dubai Hills Estate: bespoke furniture by Calibro",
    description:
      "Bespoke furniture for a 1,502 m² villa at Fairways, Dubai Hills Estate, made by Calibro to Jadex Studio's design: every piece drawn for the house.",
    url: "https://calibro.ae/projects/dubai-hills-fairways",
    type: "article",
    siteName: "Calibro",
    locale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-dubai-hills-fairways.jpg",
        width: 1200,
        height: 630,
        alt: "Double-height living room of a villa at Dubai Hills Fairways with bespoke sofas and a marble feature wall, furniture by Calibro",
      },
    ],
  },
};

export default function ProjectsDubaiHillsFairwaysPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/projects/dubai-hills-fairways#page","url":"https://calibro.ae/projects/dubai-hills-fairways","name":"Dubai Hills Fairways Villa Furniture | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/projects/dubai-hills-fairways#crumbs"},"mainEntity":{"@id":"https://calibro.ae/projects/dubai-hills-fairways#work"},"primaryImageOfPage":{"@id":"https://calibro.ae/projects/dubai-hills-fairways#img1"}},{"@type":["CreativeWork","Project"],"@id":"https://calibro.ae/projects/dubai-hills-fairways#work","name":"Dubai Hills Fairways, Dubai Hills Estate","url":"https://calibro.ae/projects/dubai-hills-fairways","description":"Bespoke furniture for a 1,502 m² villa at Fairways, Dubai Hills Estate, made by Calibro to Jadex Studio\'s design: every piece drawn for the house.","creator":{"@type":"Organization","name":"Jadex Studio"},"contributor":{"@id":"https://calibro.ae/#org"},"locationCreated":{"@type":"Place","name":"Fairways, Dubai Hills Estate, Dubai","address":{"@type":"PostalAddress","addressLocality":"Dubai","addressCountry":"AE"}},"isPartOf":{"@id":"https://calibro.ae/projects#page"},"image":[{"@id":"https://calibro.ae/projects/dubai-hills-fairways#img1"}],"producer":{"@id":"https://calibro.ae/#org"}},{"@type":"ImageObject","@id":"https://calibro.ae/projects/dubai-hills-fairways#img1","contentUrl":"https://calibro.ae/img/dubaihills-living.webp","width":1080,"height":1406,"caption":"Double-height living room of a villa at Dubai Hills Fairways with bespoke sofas and a marble feature wall, furniture by Calibro","creditText":"Calibro","copyrightNotice":"© Calibro Furniture Trading FZE"},{"@type":"BreadcrumbList","@id":"https://calibro.ae/projects/dubai-hills-fairways#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://calibro.ae/projects"},{"@type":"ListItem","position":3,"name":"Dubai Hills Fairways","item":"https://calibro.ae/projects/dubai-hills-fairways"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}},{"@type":"CollectionPage","@id":"https://calibro.ae/projects#page","url":"https://calibro.ae/projects"}]}',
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

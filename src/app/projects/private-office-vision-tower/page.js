import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Vision Tower Private Office Furniture, Dubai | Calibro",
  description:
    "Office furniture for a 2,185 m² private office at Vision Tower, Business Bay, made by Calibro to BH Architects' design: desks, meeting and lounge pieces.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/projects/private-office-vision-tower",
    languages: {
      "en-AE": "https://calibro.ae/projects/private-office-vision-tower",
      "x-default": "https://calibro.ae/projects/private-office-vision-tower",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title:
      "Private Office, Vision Tower, Business Bay: bespoke furniture by Calibro",
    description:
      "Office furniture for a 2,185 m² private office at Vision Tower, Business Bay, made by Calibro to BH Architects' design: desks, meeting and lounge pieces.",
    url: "https://calibro.ae/projects/private-office-vision-tower",
    type: "article",
    siteName: "Calibro",
    locale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-private-office-vision-tower.jpg",
        width: 1200,
        height: 630,
        alt: "Executive lounge in a private office at Vision Tower, Business Bay, with a bespoke curved sofa and tub chairs by Calibro",
      },
    ],
  },
};

export default function ProjectsPrivateOfficeVisionTowerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/projects/private-office-vision-tower#page","url":"https://calibro.ae/projects/private-office-vision-tower","name":"Vision Tower Private Office Furniture, Dubai | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/projects/private-office-vision-tower#crumbs"},"mainEntity":{"@id":"https://calibro.ae/projects/private-office-vision-tower#work"},"primaryImageOfPage":{"@id":"https://calibro.ae/projects/private-office-vision-tower#img1"}},{"@type":["CreativeWork","Project"],"@id":"https://calibro.ae/projects/private-office-vision-tower#work","name":"Private Office, Vision Tower, Business Bay","url":"https://calibro.ae/projects/private-office-vision-tower","description":"Office furniture for a 2,185 m² private office at Vision Tower, Business Bay, made by Calibro to BH Architects\' design: desks, meeting and lounge pieces.","creator":{"@type":"Organization","name":"BH Architects"},"contributor":{"@id":"https://calibro.ae/#org"},"locationCreated":{"@type":"Place","name":"Vision Tower, Business Bay, Dubai","address":{"@type":"PostalAddress","addressLocality":"Dubai","addressCountry":"AE"}},"isPartOf":{"@id":"https://calibro.ae/projects#page"},"image":[{"@id":"https://calibro.ae/projects/private-office-vision-tower#img1"}],"producer":{"@id":"https://calibro.ae/#org"}},{"@type":"ImageObject","@id":"https://calibro.ae/projects/private-office-vision-tower#img1","contentUrl":"https://calibro.ae/img/office-vision.webp","width":1874,"height":1312,"caption":"Executive lounge in a private office at Vision Tower, Business Bay, with a bespoke curved sofa and tub chairs by Calibro","creditText":"Calibro","copyrightNotice":"© Calibro Furniture Trading FZE"},{"@type":"BreadcrumbList","@id":"https://calibro.ae/projects/private-office-vision-tower#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://calibro.ae/projects"},{"@type":"ListItem","position":3,"name":"Private Office, Vision Tower","item":"https://calibro.ae/projects/private-office-vision-tower"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}},{"@type":"CollectionPage","@id":"https://calibro.ae/projects#page","url":"https://calibro.ae/projects"}]}',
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

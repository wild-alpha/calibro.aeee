import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Il Primo Penthouse Furniture, Downtown Dubai | Calibro",
  description:
    "Bespoke furniture for a 492 m² penthouse at Il Primo, Downtown Dubai, made by Calibro to WEDO Interiors' design: sofas, dining and bedroom pieces.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/projects/il-primo-penthouse",
    languages: {
      "en-AE": "https://calibro.ae/projects/il-primo-penthouse",
      "ar-AE": "https://calibro.ae/ar/projects/il-primo-penthouse",
      "x-default": "https://calibro.ae/projects/il-primo-penthouse",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Il Primo Penthouse, Downtown Dubai: bespoke furniture by Calibro",
    description:
      "A complete bespoke furniture package for a 492 m² penthouse at Il Primo Tower, produced to the design intent of WEDO Interiors.",
    url: "https://calibro.ae/projects/il-primo-penthouse",
    type: "article",
    siteName: "Calibro",
    locale: "en_AE",
    alternateLocale: "ar_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-il-primo-penthouse.jpg",
        width: 1200,
        height: 630,
        alt: "Living room of the Il Primo penthouse with bespoke modular sofas by Calibro and the Downtown Dubai skyline behind",
      },
    ],
  },
};

export default function ProjectsIlPrimoPenthousePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/projects/il-primo-penthouse#page","url":"https://calibro.ae/projects/il-primo-penthouse","name":"Il Primo Penthouse Furniture, Downtown Dubai | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/projects/il-primo-penthouse#crumbs"},"mainEntity":{"@id":"https://calibro.ae/projects/il-primo-penthouse#work"},"primaryImageOfPage":{"@id":"https://calibro.ae/projects/il-primo-penthouse#img1"}},{"@type":["CreativeWork","Project"],"@id":"https://calibro.ae/projects/il-primo-penthouse#work","name":"Il Primo Penthouse, Downtown Dubai","url":"https://calibro.ae/projects/il-primo-penthouse","description":"A complete bespoke furniture package for a 492 m² penthouse at Il Primo Tower, Downtown Dubai: modular sofas, lounge chairs, dining and bedroom pieces engineered and produced by Calibro to the design intent of WEDO Interiors.","creator":{"@type":"Organization","name":"WEDO Interiors"},"contributor":{"@id":"https://calibro.ae/#org"},"locationCreated":{"@type":"Place","name":"Il Primo Tower, Downtown Dubai","address":{"@type":"PostalAddress","addressLocality":"Dubai","addressCountry":"AE"}},"keywords":["bespoke furniture","penthouse","Downtown Dubai","modular sofa","lounge chair","dining table"],"isPartOf":{"@id":"https://calibro.ae/projects#page"},"image":[{"@id":"https://calibro.ae/projects/il-primo-penthouse#img1"},{"@id":"https://calibro.ae/projects/il-primo-penthouse#img2"},{"@id":"https://calibro.ae/projects/il-primo-penthouse#img3"}],"producer":{"@id":"https://calibro.ae/#org"}},{"@type":"ImageObject","@id":"https://calibro.ae/projects/il-primo-penthouse#img1","contentUrl":"https://calibro.ae/img/ilprimo-living-2560.webp","width":2560,"height":1706,"caption":"Living room of the Il Primo penthouse with bespoke modular sofas, lounge chairs and a glass coffee table by Calibro","creditText":"Calibro","copyrightNotice":"© Calibro Furniture Trading FZE"},{"@type":"ImageObject","@id":"https://calibro.ae/projects/il-primo-penthouse#img2","contentUrl":"https://calibro.ae/img/ilprimo-a06.webp","width":2560,"height":3414,"caption":"Dining area of the Il Primo penthouse: an oval table with green upholstered dining chairs, a decorative screen and a chandelier of glass leaves","creditText":"Calibro","copyrightNotice":"© Calibro Furniture Trading FZE"},{"@type":"ImageObject","@id":"https://calibro.ae/projects/il-primo-penthouse#img3","contentUrl":"https://calibro.ae/img/ilprimo-a14.webp","width":2560,"height":1706,"caption":"Bedroom of the Il Primo penthouse with an upholstered bed, a tall headboard wall, bedside pendant lights and a rug","creditText":"Calibro","copyrightNotice":"© Calibro Furniture Trading FZE"},{"@type":"BreadcrumbList","@id":"https://calibro.ae/projects/il-primo-penthouse#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://calibro.ae/projects"},{"@type":"ListItem","position":3,"name":"Il Primo Penthouse","item":"https://calibro.ae/projects/il-primo-penthouse"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}},{"@type":"CollectionPage","@id":"https://calibro.ae/projects#page","url":"https://calibro.ae/projects"}]}',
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

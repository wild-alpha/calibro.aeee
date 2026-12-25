import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Sobha S Tower Penthouse Furniture, Dubai | Calibro",
  description:
    "A complete bespoke furniture collection for a 624 m² penthouse at Sobha – The S Tower, Dubai, made by Calibro to FF+D Architects' design.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/projects/sobha-s-tower",
    languages: {
      "en-AE": "https://calibro.ae/projects/sobha-s-tower",
      "x-default": "https://calibro.ae/projects/sobha-s-tower",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Sobha – The S Tower, Dubai: bespoke furniture by Calibro",
    description:
      "A complete bespoke furniture collection for a 624 m² penthouse at Sobha – The S Tower, Dubai, made by Calibro to FF+D Architects' design.",
    url: "https://calibro.ae/projects/sobha-s-tower",
    type: "article",
    siteName: "Calibro",
    locale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-sobha-s-tower.jpg",
        width: 1200,
        height: 630,
        alt: "Lounge corner of the Sobha – The S Tower penthouse with bespoke sculptural armchairs and a bronze-clad fireplace wall, furniture by Calibro",
      },
    ],
  },
};

export default function ProjectsSobhaSTowerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/projects/sobha-s-tower#page","url":"https://calibro.ae/projects/sobha-s-tower","name":"Sobha S Tower Penthouse Furniture, Dubai | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/projects/sobha-s-tower#crumbs"},"mainEntity":{"@id":"https://calibro.ae/projects/sobha-s-tower#work"},"primaryImageOfPage":{"@id":"https://calibro.ae/projects/sobha-s-tower#img1"}},{"@type":["CreativeWork","Project"],"@id":"https://calibro.ae/projects/sobha-s-tower#work","name":"Sobha – The S Tower, Dubai","url":"https://calibro.ae/projects/sobha-s-tower","description":"A complete bespoke furniture collection for a 624 m² penthouse at Sobha – The S Tower, Dubai, made by Calibro to FF+D Architects\' design.","creator":{"@type":"Organization","name":"FF+D Architects"},"contributor":{"@id":"https://calibro.ae/#org"},"locationCreated":{"@type":"Place","name":"Sobha – The S Tower, Dubai","address":{"@type":"PostalAddress","addressLocality":"Dubai","addressCountry":"AE"}},"isPartOf":{"@id":"https://calibro.ae/projects#page"},"image":[{"@id":"https://calibro.ae/projects/sobha-s-tower#img1"}],"producer":{"@id":"https://calibro.ae/#org"}},{"@type":"ImageObject","@id":"https://calibro.ae/projects/sobha-s-tower#img1","contentUrl":"https://calibro.ae/img/sobha-lounge.webp","width":1080,"height":1440,"caption":"Lounge corner of the Sobha – The S Tower penthouse with bespoke sculptural armchairs and a bronze-clad fireplace wall, furniture by Calibro","creditText":"Calibro","copyrightNotice":"© Calibro Furniture Trading FZE"},{"@type":"BreadcrumbList","@id":"https://calibro.ae/projects/sobha-s-tower#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://calibro.ae/projects"},{"@type":"ListItem","position":3,"name":"Sobha – The S Tower","item":"https://calibro.ae/projects/sobha-s-tower"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}},{"@type":"CollectionPage","@id":"https://calibro.ae/projects#page","url":"https://calibro.ae/projects"}]}',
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

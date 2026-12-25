import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Bespoke Furniture Projects in Dubai | Calibro",
  description:
    "Eight bespoke furniture and FF&E projects in Dubai, each made to the designer's drawings: penthouses, villas, a private office and a hotel reception.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/projects",
    languages: {
      "en-AE": "https://calibro.ae/projects",
      "ar-AE": "https://calibro.ae/ar/projects",
      "x-default": "https://calibro.ae/projects",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Bespoke Furniture Projects in Dubai | Calibro",
    description:
      "Eight projects delivered in Dubai, each produced to the architect's or interior designer's drawings and credited to them.",
    url: "https://calibro.ae/projects",
    type: "website",
    siteName: "Calibro",
    locale: "en_AE",
    alternateLocale: "ar_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-projects.jpg",
        width: 1200,
        height: 630,
        alt: "Living room of the Il Primo penthouse in Downtown Dubai with bespoke furniture made by Calibro",
      },
    ],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <link
        rel={"preload"}
        href={"/assets/fonts/TWKLausanne-400.woff2"}
        as={"font"}
        type={"font/woff2"}
        crossOrigin={""}
      />
      <link
        rel={"preload"}
        href={"/assets/fonts/TWKLausanne-300.woff2"}
        as={"font"}
        type={"font/woff2"}
        crossOrigin={""}
      />
      <link
        rel={"preload"}
        href={"/assets/fonts/TWKLausanne-500.woff2"}
        as={"font"}
        type={"font/woff2"}
        crossOrigin={""}
      />
      <link
        rel={"preload"}
        href={"/img/ilprimo-living-2560.webp"}
        as={"image"}
        imageSrcSet={
          "/img/w400/ilprimo-living-2560.webp 400w, /img/w800/ilprimo-living-2560.webp 800w, /img/w1400/ilprimo-living-2560.webp 1400w, /img/ilprimo-living-2560.webp 2560w"
        }
        imageSizes={"(max-width: 760px) 100vw, 82vw"}
        fetchPriority={"high"}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"CollectionPage","@id":"https://calibro.ae/projects#page","url":"https://calibro.ae/projects","name":"Bespoke Furniture Projects in Dubai | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/projects#crumbs"},"mainEntity":{"@id":"https://calibro.ae/projects#list"}},{"@type":"ItemList","@id":"https://calibro.ae/projects#list","name":"Calibro projects","numberOfItems":8,"itemListOrder":"https://schema.org/ItemListOrderAscending","itemListElement":[{"@type":"ListItem","position":1,"url":"https://calibro.ae/projects/il-primo-penthouse","name":"Il Primo Penthouse, Downtown Dubai","item":{"@id":"https://calibro.ae/projects/il-primo-penthouse#work"}},{"@type":"ListItem","position":2,"url":"https://calibro.ae/projects/grand-bleu-tower-1","name":"Grand Bleu Tower 1, Emaar Beachfront","item":{"@id":"https://calibro.ae/projects/grand-bleu-tower-1#work"}},{"@type":"ListItem","position":3,"url":"https://calibro.ae/projects/study-house","name":"Study House, Al Khawaneej","item":{"@id":"https://calibro.ae/projects/study-house#work"}},{"@type":"ListItem","position":4,"url":"https://calibro.ae/projects/sobha-s-tower","name":"Sobha – The S Tower","item":{"@id":"https://calibro.ae/projects/sobha-s-tower#work"}},{"@type":"ListItem","position":5,"url":"https://calibro.ae/projects/dubai-hills-fairways","name":"Dubai Hills Fairways","item":{"@id":"https://calibro.ae/projects/dubai-hills-fairways#work"}},{"@type":"ListItem","position":6,"url":"https://calibro.ae/projects/private-office-vision-tower","name":"Private Office, Vision Tower","item":{"@id":"https://calibro.ae/projects/private-office-vision-tower#work"}},{"@type":"ListItem","position":7,"url":"https://calibro.ae/projects/so-uptown-tower","name":"SO/ Uptown Tower, secondary reception","item":{"@id":"https://calibro.ae/projects/so-uptown-tower#work"}},{"@type":"ListItem","position":8,"url":"https://calibro.ae/projects/beauport-tower","name":"Beauport Tower, Dubai Marina","item":{"@id":"https://calibro.ae/projects/beauport-tower#work"}}]},{"@type":"BreadcrumbList","@id":"https://calibro.ae/projects#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://calibro.ae/projects"}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "SO/ Uptown Tower Reception Furniture, Dubai | Calibro",
  description:
    "A bespoke furniture package for the 314.6 m² secondary reception at SO/ Uptown Tower, Dubai, made by Calibro for a high-traffic hotel arrival space.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/projects/so-uptown-tower",
    languages: {
      "en-AE": "https://calibro.ae/projects/so-uptown-tower",
      "x-default": "https://calibro.ae/projects/so-uptown-tower",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "SO/ Uptown Tower, Uptown Dubai: bespoke furniture by Calibro",
    description:
      "A bespoke furniture package for the 314.6 m² secondary reception at SO/ Uptown Tower, Dubai, made by Calibro for a high-traffic hotel arrival space.",
    url: "https://calibro.ae/projects/so-uptown-tower",
    type: "article",
    siteName: "Calibro",
    locale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-so-uptown-tower.jpg",
        width: 1200,
        height: 630,
        alt: "Secondary reception at SO/ Uptown Tower, Uptown Dubai, with bespoke sofas, armchairs and tables by Calibro",
      },
    ],
  },
};

export default function ProjectsSoUptownTowerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/projects/so-uptown-tower#page","url":"https://calibro.ae/projects/so-uptown-tower","name":"SO/ Uptown Tower Reception Furniture, Dubai | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/projects/so-uptown-tower#crumbs"},"mainEntity":{"@id":"https://calibro.ae/projects/so-uptown-tower#work"},"primaryImageOfPage":{"@id":"https://calibro.ae/projects/so-uptown-tower#img1"}},{"@type":["CreativeWork","Project"],"@id":"https://calibro.ae/projects/so-uptown-tower#work","name":"SO/ Uptown Tower, Uptown Dubai","url":"https://calibro.ae/projects/so-uptown-tower","description":"A bespoke furniture package for the 314.6 m² secondary reception at SO/ Uptown Tower, Dubai, made by Calibro for a high-traffic hotel arrival space.","contributor":{"@id":"https://calibro.ae/#org"},"locationCreated":{"@type":"Place","name":"Uptown Tower, Uptown Dubai","address":{"@type":"PostalAddress","addressLocality":"Dubai","addressCountry":"AE"}},"isPartOf":{"@id":"https://calibro.ae/projects#page"},"image":[{"@id":"https://calibro.ae/projects/so-uptown-tower#img1"}],"producer":{"@id":"https://calibro.ae/#org"}},{"@type":"ImageObject","@id":"https://calibro.ae/projects/so-uptown-tower#img1","contentUrl":"https://calibro.ae/img/souptown-reception.webp","width":1080,"height":1410,"caption":"Secondary reception at SO/ Uptown Tower, Uptown Dubai, with bespoke sofas, armchairs and tables by Calibro","creditText":"Calibro","copyrightNotice":"© Calibro Furniture Trading FZE"},{"@type":"BreadcrumbList","@id":"https://calibro.ae/projects/so-uptown-tower#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://calibro.ae/projects"},{"@type":"ListItem","position":3,"name":"SO/ Uptown Tower","item":"https://calibro.ae/projects/so-uptown-tower"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}},{"@type":"CollectionPage","@id":"https://calibro.ae/projects#page","url":"https://calibro.ae/projects"}]}',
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

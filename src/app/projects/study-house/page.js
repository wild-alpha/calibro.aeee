import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Study House Cinema Seating, Al Khawaneej | Calibro",
  description:
    "Bespoke reclining cinema sofas for a residence at Al Khawaneej, Dubai, engineered and produced by Calibro to ISTO Architecture's design, in two tiers.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/projects/study-house",
    languages: {
      "en-AE": "https://calibro.ae/projects/study-house",
      "x-default": "https://calibro.ae/projects/study-house",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Study House, Al Khawaneej: bespoke furniture by Calibro",
    description:
      "Bespoke reclining cinema sofas for a residence at Al Khawaneej, Dubai, engineered and produced by Calibro to ISTO Architecture's design, in two tiers.",
    url: "https://calibro.ae/projects/study-house",
    type: "article",
    siteName: "Calibro",
    locale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-study-house.jpg",
        width: 1200,
        height: 630,
        alt: "Private cinema at Study House, Al Khawaneej, with two tiers of bespoke reclining sofas by Calibro",
      },
    ],
  },
};

export default function ProjectsStudyHousePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/projects/study-house#page","url":"https://calibro.ae/projects/study-house","name":"Study House Cinema Seating, Al Khawaneej | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/projects/study-house#crumbs"},"mainEntity":{"@id":"https://calibro.ae/projects/study-house#work"},"primaryImageOfPage":{"@id":"https://calibro.ae/projects/study-house#img1"}},{"@type":["CreativeWork","Project"],"@id":"https://calibro.ae/projects/study-house#work","name":"Study House, Al Khawaneej","url":"https://calibro.ae/projects/study-house","description":"Bespoke reclining cinema sofas for a residence at Al Khawaneej, Dubai, engineered and produced by Calibro to ISTO Architecture\'s design, in two tiers.","creator":{"@type":"Organization","name":"ISTO Architecture"},"contributor":{"@id":"https://calibro.ae/#org"},"locationCreated":{"@type":"Place","name":"Wadi Al Amardi, Al Khawaneej, Dubai","address":{"@type":"PostalAddress","addressLocality":"Dubai","addressCountry":"AE"}},"isPartOf":{"@id":"https://calibro.ae/projects#page"},"image":[{"@id":"https://calibro.ae/projects/study-house#img1"}],"producer":{"@id":"https://calibro.ae/#org"}},{"@type":"ImageObject","@id":"https://calibro.ae/projects/study-house#img1","contentUrl":"https://calibro.ae/img/studyhouse-cinema-2560.webp","width":2560,"height":1706,"caption":"Private cinema at Study House, Al Khawaneej, with two tiers of bespoke reclining sofas by Calibro","creditText":"Calibro","copyrightNotice":"© Calibro Furniture Trading FZE"},{"@type":"BreadcrumbList","@id":"https://calibro.ae/projects/study-house#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://calibro.ae/projects"},{"@type":"ListItem","position":3,"name":"Study House","item":"https://calibro.ae/projects/study-house"}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}},{"@type":"CollectionPage","@id":"https://calibro.ae/projects#page","url":"https://calibro.ae/projects"}]}',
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

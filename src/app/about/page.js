import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "About Calibro: Bespoke Furniture Studio in Jebel Ali, Dubai",
  description:
    "Calibro: a Dubai studio for bespoke furniture, joinery and contract FF&E, founded 2025 on 18+ years of team experience; audited UAE partner workshops.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/about",
    languages: {
      "en-AE": "https://calibro.ae/about",
      "ar-AE": "https://calibro.ae/ar/about",
      "x-default": "https://calibro.ae/about",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "About Calibro: Bespoke Furniture Studio in Jebel Ali, Dubai",
    description:
      "A Dubai studio for bespoke furniture, joinery and contract FF&E. Founded 2025 on 18+ years of team experience.",
    url: "https://calibro.ae/about",
    type: "website",
    siteName: "Calibro",
    locale: "en_AE",
    alternateLocale: "ar_AE",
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

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"AboutPage","@id":"https://calibro.ae/about#page","url":"https://calibro.ae/about","name":"About Calibro: Bespoke Furniture Studio in Jebel Ali, Dubai","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"en-AE","breadcrumb":{"@id":"https://calibro.ae/about#crumbs"},"mainEntity":{"@id":"https://calibro.ae/#org"}},{"@type":"Person","@id":"https://calibro.ae/#abdulrahman-hassan","name":"Abdulrahman Hassan","jobTitle":"Architect, Design & Project Development","worksFor":{"@id":"https://calibro.ae/#org"},"image":"https://calibro.ae/img/founder-portrait.webp","url":"https://calibro.ae/about"},{"@type":"Organization","@id":"https://calibro.ae/#org","employee":{"@id":"https://calibro.ae/#abdulrahman-hassan"},"name":"Calibro","legalName":"Calibro Furniture Trading FZE","alternateName":["Calibro Furniture","Calibro Furniture Trading"],"url":"https://calibro.ae/","foundingDate":"2025","email":"info@calibro.ae","telephone":"+971586045588","slogan":"Exactly as drawn.","logo":{"@type":"ImageObject","url":"https://calibro.ae/img/og/calibro-logo.png","width":512,"height":512},"image":"https://calibro.ae/img/og/calibro-home.jpg","description":"Calibro is a Dubai studio for bespoke and custom furniture, joinery and contract FF&E. It takes the drawings of architects and interior designers and delivers them as built pieces: detailed in shop drawings, sampled and approved, produced in audited UAE partner workshops, installed and looked after. Calibro Furniture Trading FZE was founded in 2025 on 18+ years of team experience, with a studio in Jebel Ali.","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"},"location":{"@id":"https://calibro.ae/#studio"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"knowsAbout":[{"@type":"Thing","name":"Bespoke furniture"},{"@type":"Thing","name":"Custom furniture"},{"@type":"Thing","name":"Contract furniture"},{"@type":"Thing","name":"Joinery","sameAs":"https://en.wikipedia.org/wiki/Joinery"},{"@type":"Thing","name":"Cabinetry","sameAs":"https://en.wikipedia.org/wiki/Cabinetry"},{"@type":"Thing","name":"Upholstery","sameAs":"https://en.wikipedia.org/wiki/Upholstery"},{"@type":"Thing","name":"FF&E procurement"},{"@type":"Thing","name":"Value engineering","sameAs":"https://en.wikipedia.org/wiki/Value_engineering"}],"knowsLanguage":["en","ar"],"contactPoint":{"@type":"ContactPoint","contactType":"sales","telephone":"+971586045588","email":"info@calibro.ae","availableLanguage":["en","ar"]}},{"@type":"LocalBusiness","@id":"https://calibro.ae/#studio","name":"Calibro","parentOrganization":{"@id":"https://calibro.ae/#org"},"url":"https://calibro.ae/contact","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"image":"https://calibro.ae/img/og/calibro-home.jpg","hasMap":"https://www.google.com/maps/search/?api=1&query=47+Street+Jebel+Ali+Industrial+Area+Dubai"},{"@type":"BreadcrumbList","@id":"https://calibro.ae/about#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://calibro.ae/"},{"@type":"ListItem","position":2,"name":"Studio","item":"https://calibro.ae/about"}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

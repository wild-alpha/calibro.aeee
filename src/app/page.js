import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "Bespoke & Custom Furniture, Contract FF&E in Dubai | Calibro",
  description:
    "Calibro, Dubai: bespoke and custom furniture, joinery and contract FF&E made to designers' drawings in audited UAE partner workshops.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/",
    languages: {
      "en-AE": "https://calibro.ae/",
      "ar-AE": "https://calibro.ae/ar",
      "x-default": "https://calibro.ae/",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Bespoke & Custom Furniture, Contract FF&E in Dubai | Calibro",
    description:
      "Bespoke furniture, joinery and contract FF&E made to the drawings of architects and interior designers. Exactly as drawn.",
    url: "https://calibro.ae/",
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

export default function HomePage() {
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
        href={"/video/hero-poster.webp"}
        as={"image"}
        imageSrcSet={
          "/video/w400/hero-poster.webp 400w, /video/w800/hero-poster.webp 800w, /video/w1400/hero-poster.webp 1400w, /video/hero-poster.webp 1920w"
        }
        imageSizes={"100vw"}
        fetchPriority={"high"}
        media={"(min-width: 761px)"}
      />
      <link
        rel={"preload"}
        href={"/video/hero-poster-portrait.webp"}
        as={"image"}
        fetchPriority={"high"}
        media={"(max-width: 760px)"}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","alternateName":["Calibro Furniture","Calibro Furniture Trading"],"legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","foundingDate":"2025","disambiguatingDescription":"Bespoke and custom furniture, joinery and contract FF&E company in Dubai, United Arab Emirates, founded 2025.","email":"info@calibro.ae","telephone":"+971586045588","slogan":"Exactly as drawn.","description":"Calibro is a Dubai studio for bespoke and custom furniture, joinery and contract FF&E. It takes the drawings of architects and interior designers and delivers them as built pieces: detailed in shop drawings, sampled and approved, produced in audited UAE partner workshops, installed and looked after.","logo":{"@type":"ImageObject","url":"https://calibro.ae/img/og/calibro-logo.png","width":512,"height":512},"image":"https://calibro.ae/img/og/calibro-home.jpg","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"},"areaServed":[{"@type":"City","name":"Dubai","sameAs":"https://en.wikipedia.org/wiki/Dubai"},{"@type":"Country","name":"United Arab Emirates","sameAs":"https://en.wikipedia.org/wiki/United_Arab_Emirates"}],"knowsAbout":[{"@type":"Thing","name":"Bespoke furniture"},{"@type":"Thing","name":"Custom furniture"},{"@type":"Thing","name":"Contract furniture"},{"@type":"Thing","name":"Joinery","sameAs":"https://en.wikipedia.org/wiki/Joinery"},{"@type":"Thing","name":"Cabinetry","sameAs":"https://en.wikipedia.org/wiki/Cabinetry"},{"@type":"Thing","name":"Upholstery","sameAs":"https://en.wikipedia.org/wiki/Upholstery"},{"@type":"Thing","name":"FF&E procurement"},{"@type":"Thing","name":"Value engineering","sameAs":"https://en.wikipedia.org/wiki/Value_engineering"},{"@type":"Thing","name":"Furniture installation"}],"hasOfferCatalog":{"@type":"OfferCatalog","name":"Calibro services","itemListElement":[{"@type":"Offer","itemOffered":{"@id":"https://calibro.ae/bespoke-furniture#service"}},{"@type":"Offer","itemOffered":{"@id":"https://calibro.ae/joinery#service"}},{"@type":"Offer","itemOffered":{"@id":"https://calibro.ae/ffe#service"}},{"@type":"Offer","itemOffered":{"@id":"https://calibro.ae/value-engineering#service"}},{"@type":"Offer","itemOffered":{"@id":"https://calibro.ae/delivery-installation#service"}}]},"contactPoint":{"@type":"ContactPoint","contactType":"sales","telephone":"+971586045588","email":"info@calibro.ae","availableLanguage":["en","ar"]}},{"@type":"LocalBusiness","@id":"https://calibro.ae/#studio","name":"Calibro","parentOrganization":{"@id":"https://calibro.ae/#org"},"url":"https://calibro.ae/contact","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"image":"https://calibro.ae/img/og/calibro-home.jpg","hasMap":"https://www.google.com/maps/search/?api=1&query=47+Street+Jebel+Ali+Industrial+Area+Dubai"},{"@type":"WebSite","@id":"https://calibro.ae/#site","url":"https://calibro.ae/","name":"Calibro","inLanguage":["en-AE","ar-AE"],"publisher":{"@id":"https://calibro.ae/#org"}},{"@type":"WebPage","@id":"https://calibro.ae/#page","url":"https://calibro.ae/","name":"Bespoke & Custom Furniture, Contract FF&E in Dubai | Calibro","isPartOf":{"@id":"https://calibro.ae/#site"},"about":{"@id":"https://calibro.ae/#org"},"inLanguage":"en-AE","video":{"@id":"https://calibro.ae/#film01"}},{"@type":"VideoObject","@id":"https://calibro.ae/#film01","name":"Calibro, Film 01","description":"A 30-second silent brand film for Calibro, the Dubai studio for bespoke furniture, joinery and contract FF&E: monochrome scenes of fabric, concrete, light and the city.","thumbnailUrl":["https://calibro.ae/video/hero-poster.webp"],"contentUrl":"https://calibro.ae/video/hero-desktop.mp4","uploadDate":"2026-11-08","duration":"PT30S","width":1920,"height":1080,"inLanguage":"en","isFamilyFriendly":true,"publisher":{"@id":"https://calibro.ae/#org"}},{"@type":"Service","@id":"https://calibro.ae/bespoke-furniture#service","name":"Bespoke furniture","url":"https://calibro.ae/bespoke-furniture","provider":{"@id":"https://calibro.ae/#org"}},{"@type":"Service","@id":"https://calibro.ae/joinery#service","name":"Joinery","url":"https://calibro.ae/joinery","provider":{"@id":"https://calibro.ae/#org"}},{"@type":"Service","@id":"https://calibro.ae/ffe#service","name":"Contract FF&E","url":"https://calibro.ae/ffe","provider":{"@id":"https://calibro.ae/#org"}},{"@type":"Service","@id":"https://calibro.ae/value-engineering#service","name":"Value engineering","url":"https://calibro.ae/value-engineering","provider":{"@id":"https://calibro.ae/#org"}},{"@type":"Service","@id":"https://calibro.ae/delivery-installation#service","name":"Installation and aftercare","url":"https://calibro.ae/delivery-installation","provider":{"@id":"https://calibro.ae/#org"}},{"@type":"ItemList","@id":"https://calibro.ae/#projects","name":"Selected projects","itemListOrder":"https://schema.org/ItemListOrderAscending","itemListElement":[{"@type":"ListItem","position":1,"url":"https://calibro.ae/projects/il-primo-penthouse","name":"Il Primo Penthouse, Downtown Dubai","item":{"@id":"https://calibro.ae/projects/il-primo-penthouse#work"}},{"@type":"ListItem","position":2,"url":"https://calibro.ae/projects/grand-bleu-tower-1","name":"Grand Bleu Tower 1, Emaar Beachfront","item":{"@id":"https://calibro.ae/projects/grand-bleu-tower-1#work"}},{"@type":"ListItem","position":3,"url":"https://calibro.ae/projects/study-house","name":"Study House, Al Khawaneej","item":{"@id":"https://calibro.ae/projects/study-house#work"}},{"@type":"ListItem","position":4,"url":"https://calibro.ae/projects/sobha-s-tower","name":"Sobha – The S Tower","item":{"@id":"https://calibro.ae/projects/sobha-s-tower#work"}},{"@type":"ListItem","position":5,"url":"https://calibro.ae/projects/dubai-hills-fairways","name":"Dubai Hills Fairways","item":{"@id":"https://calibro.ae/projects/dubai-hills-fairways#work"}},{"@type":"ListItem","position":6,"url":"https://calibro.ae/projects/private-office-vision-tower","name":"Private Office, Vision Tower","item":{"@id":"https://calibro.ae/projects/private-office-vision-tower#work"}},{"@type":"ListItem","position":7,"url":"https://calibro.ae/projects/so-uptown-tower","name":"SO/ Uptown Tower, Uptown Dubai","item":{"@id":"https://calibro.ae/projects/so-uptown-tower#work"}},{"@type":"ListItem","position":8,"url":"https://calibro.ae/projects/beauport-tower","name":"Beauport Tower, Dubai Marina","item":{"@id":"https://calibro.ae/projects/beauport-tower#work"}}],"numberOfItems":8},{"@type":"FAQPage","@id":"https://calibro.ae/#faq","mainEntity":[{"@type":"Question","name":"Does Calibro have its own factory?","acceptedAnswer":{"@type":"Answer","text":"No. Calibro produces through audited partner workshops in the UAE, chosen for each project\'s materials and scale. Calibro owns the engineering, the shop drawings, quality control, delivery and installation, and stays your single point of responsibility."}},{"@type":"Question","name":"Do you work from an interior designer\'s drawings?","acceptedAnswer":{"@type":"Answer","text":"Yes. Most projects start from an architect\'s or interior designer\'s drawings and specification. Calibro details every piece in shop drawings and returns them for approval before anything is made."}},{"@type":"Question","name":"What kinds of projects does Calibro deliver?","acceptedAnswer":{"@type":"Answer","text":"Private residences, penthouses and villas, building receptions and workplaces in Dubai, including Il Primo, Sobha – The S Tower, Grand Bleu Tower 1, Dubai Hills Fairways and a 2,185 m² office at Vision Tower."}},{"@type":"Question","name":"Can Calibro value-engineer a furniture specification?","acceptedAnswer":{"@type":"Answer","text":"Yes. Calibro proposes material and construction alternatives that bring a package into budget or programme while protecting the design intent. Every change is submitted for the designer\'s written approval."}},{"@type":"Question","name":"What should I send to get a quotation?","acceptedAnswer":{"@type":"Answer","text":"Drawings, a specification or finishes schedule, and a BOQ if you have one. An early sketch is enough to start. Calibro replies with questions, an approach and a timeline."}},{"@type":"Question","name":"Where is Calibro based?","acceptedAnswer":{"@type":"Answer","text":"Calibro\'s studio is on 47 Street, Jebel Ali Industrial Area, Dubai, by appointment. The company is Calibro Furniture Trading FZE, licensed in Ajman Free Zone (licence 53390)."}}]}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

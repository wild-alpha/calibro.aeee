import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "مشاريع أثاث حسب الطلب في دبي | كاليبرو",
  description:
    "ثمانية مشاريع أثاث حسب الطلب وتجهيزات FF&E في دبي، نُفِّذ كل منها وفق رسومات مصمم الديكور ونُسب إليه: بنتهاوسات وفلل ومكتب خاص واستقبال فندقي.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/ar/projects",
    languages: {
      "ar-AE": "https://calibro.ae/ar/projects",
      "en-AE": "https://calibro.ae/projects",
      "x-default": "https://calibro.ae/projects",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "مشاريع أثاث حسب الطلب في دبي | كاليبرو",
    description:
      "ثمانية مشاريع في دبي، نُفِّذ كل منها وفق رسومات المصمم ونُسب إليه.",
    url: "https://calibro.ae/ar/projects",
    type: "website",
    siteName: "Calibro",
    locale: "ar_AE",
    alternateLocale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-projects.jpg",
        width: 1200,
        height: 630,
        alt: "غرفة المعيشة في بنتهاوس إل بريمو بأثاث من صنع كاليبرو",
      },
    ],
  },
};

export default function ArProjectsPage() {
  return (
    <>
      <link
        rel={"preload"}
        href={"/assets/fonts/ReadexPro-VF-ar.woff2"}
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
            '{"@context":"https://schema.org","@graph":[{"@type":"CollectionPage","@id":"https://calibro.ae/ar/projects#page","url":"https://calibro.ae/ar/projects","name":"مشاريع أثاث حسب الطلب في دبي | كاليبرو","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"ar-AE","mainEntity":{"@id":"https://calibro.ae/ar/projects#list"},"breadcrumb":{"@id":"https://calibro.ae/ar/projects#crumbs"}},{"@type":"ItemList","@id":"https://calibro.ae/ar/projects#list","name":"مشاريع كاليبرو","numberOfItems":8,"itemListElement":[{"@type":"ListItem","position":1,"url":"https://calibro.ae/projects/il-primo-penthouse","name":"بنتهاوس إل بريمو"},{"@type":"ListItem","position":2,"url":"https://calibro.ae/projects/grand-bleu-tower-1","name":"جراند بلو تاور 1"},{"@type":"ListItem","position":3,"url":"https://calibro.ae/projects/study-house","name":"ستادي هاوس"},{"@type":"ListItem","position":4,"url":"https://calibro.ae/projects/sobha-s-tower","name":"صبحا – برج S"},{"@type":"ListItem","position":5,"url":"https://calibro.ae/projects/dubai-hills-fairways","name":"دبي هيلز فيروايز"},{"@type":"ListItem","position":6,"url":"https://calibro.ae/projects/private-office-vision-tower","name":"مكتب خاص، فيجن تاور"},{"@type":"ListItem","position":7,"url":"https://calibro.ae/projects/so-uptown-tower","name":"SO/ أبتاون تاور"},{"@type":"ListItem","position":8,"url":"https://calibro.ae/projects/beauport-tower","name":"بيوبورت تاور"}]},{"@type":"BreadcrumbList","@id":"https://calibro.ae/ar/projects#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":"https://calibro.ae/ar"},{"@type":"ListItem","position":2,"name":"المشاريع","item":"https://calibro.ae/ar/projects"}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "أثاث بنتهاوس إل بريمو، وسط مدينة دبي | كاليبرو",
  description:
    "أثاث حسب الطلب لبنتهاوس بمساحة 492 م² في إل بريمو بوسط مدينة دبي، صنعته كاليبرو وفق تصميم WEDO Interiors: أرائك وكراسي استرخاء وقطع طعام ونوم.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/ar/projects/il-primo-penthouse",
    languages: {
      "ar-AE": "https://calibro.ae/ar/projects/il-primo-penthouse",
      "en-AE": "https://calibro.ae/projects/il-primo-penthouse",
      "x-default": "https://calibro.ae/projects/il-primo-penthouse",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "بنتهاوس إل بريمو، وسط مدينة دبي: أثاث حسب الطلب من كاليبرو",
    description:
      "حزمة أثاث حسب الطلب كاملة لبنتهاوس بمساحة 492 م² في برج إل بريمو، نُفِّذت وفق تصميم WEDO Interiors.",
    url: "https://calibro.ae/ar/projects/il-primo-penthouse",
    type: "article",
    siteName: "Calibro",
    locale: "ar_AE",
    alternateLocale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-il-primo-penthouse.jpg",
        width: 1200,
        height: 630,
        alt: "غرفة المعيشة في بنتهاوس إل بريمو بأرائك معيارية من صنع كاليبرو وأفق دبي خلفها",
      },
    ],
  },
};

export default function ArProjectsIlPrimoPenthousePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/ar/projects/il-primo-penthouse#page","url":"https://calibro.ae/ar/projects/il-primo-penthouse","name":"أثاث بنتهاوس إل بريمو، وسط مدينة دبي | كاليبرو","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"ar-AE","mainEntity":{"@id":"https://calibro.ae/projects/il-primo-penthouse#work"},"breadcrumb":{"@id":"https://calibro.ae/ar/projects/il-primo-penthouse#crumbs"}},{"@type":"BreadcrumbList","@id":"https://calibro.ae/ar/projects/il-primo-penthouse#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":"https://calibro.ae/ar"},{"@type":"ListItem","position":2,"name":"المشاريع","item":"https://calibro.ae/ar/projects"},{"@type":"ListItem","position":3,"name":"بنتهاوس إل بريمو","item":"https://calibro.ae/ar/projects/il-primo-penthouse"}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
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

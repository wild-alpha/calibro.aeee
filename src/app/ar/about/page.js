import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "عن كاليبرو: استوديو أثاث حسب الطلب في جبل علي، دبي",
  description:
    "استوديو في دبي للأثاث حسب الطلب وأعمال النجارة وتجهيزات FF&E التعاقدية، تأسس عام 2025 بخبرة فريق تتجاوز 18 عاماً، ويُنتج عبر ورش شريكة مدقَّقة في الإمارات.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/ar/about",
    languages: {
      "ar-AE": "https://calibro.ae/ar/about",
      "en-AE": "https://calibro.ae/about",
      "x-default": "https://calibro.ae/about",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "عن كاليبرو: استوديو أثاث حسب الطلب في جبل علي، دبي",
    description:
      "استوديو في دبي للأثاث حسب الطلب وأعمال النجارة وتجهيزات FF&E التعاقدية، تأسس عام 2025 بخبرة فريق تتجاوز 18 عاماً، ويُنتج عبر ورش شريكة مدقَّقة في الإمارات.",
    url: "https://calibro.ae/ar/about",
    type: "website",
    siteName: "Calibro",
    locale: "ar_AE",
    alternateLocale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-home.jpg",
        width: 1200,
        height: 630,
        alt: "غرفة المعيشة في بنتهاوس إل بريمو بوسط مدينة دبي بأثاث من صنع كاليبرو",
      },
    ],
  },
};

export default function ArAboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/ar/about#page","url":"https://calibro.ae/ar/about","name":"عن كاليبرو: استوديو أثاث حسب الطلب في جبل علي، دبي","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"ar-AE","breadcrumb":{"@id":"https://calibro.ae/ar/about#crumbs"}},{"@type":"BreadcrumbList","@id":"https://calibro.ae/ar/about#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":"https://calibro.ae/ar"},{"@type":"ListItem","position":2,"name":"الاستوديو","item":"https://calibro.ae/ar/about"}]},{"@type":"FAQPage","@id":"https://calibro.ae/ar/about#faq","mainEntity":[{"@type":"Question","name":"هل تملك كاليبرو مصنعاً؟","acceptedAnswer":{"@type":"Answer","text":"لا. يُنفَّذ الإنتاج في ورش شريكة مدقَّقة في الإمارات تُختار لكل مشروع، وتملك كاليبرو الرسومات التنفيذية والإشراف والفحوصات وقرار الإفراج، وتبقى جهة المسؤولية الواحدة."}},{"@type":"Question","name":"أين يقع الاستوديو؟","acceptedAnswer":{"@type":"Answer","text":"في شارع 47 بمنطقة جبل علي الصناعية، دبي، والزيارة بموعد مسبق."}},{"@type":"Question","name":"كيف أبدأ؟","acceptedAnswer":{"@type":"Answer","text":"أرسلوا الرسومات أو المواصفات أو جدول الكميات أو حتى رسماً أولياً عبر صفحة اتصل بنا أو واتساب، ونردّ بالأسئلة ومنهجية التنفيذ والجدول الزمني."}}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

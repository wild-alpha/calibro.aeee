import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "منهجية كاليبرو: من الرسم إلى التركيب في ست خطوات",
  description:
    "كيف يسير مشروع كاليبرو: مراجعة الرسومات، الرسومات التنفيذية، العيّنات، الإنتاج في ورش شريكة مدقَّقة، ضبط الجودة عند نقاط التوقف، ثم التركيب.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/ar/process",
    languages: {
      "ar-AE": "https://calibro.ae/ar/process",
      "en-AE": "https://calibro.ae/process",
      "x-default": "https://calibro.ae/process",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "منهجية كاليبرو: من الرسم إلى التركيب في ست خطوات",
    description:
      "كيف يسير مشروع كاليبرو: مراجعة الرسومات، الرسومات التنفيذية، العيّنات، الإنتاج في ورش شريكة مدقَّقة، ضبط الجودة عند نقاط التوقف، ثم التركيب.",
    url: "https://calibro.ae/ar/process",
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

export default function ArProcessPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/ar/process#page","url":"https://calibro.ae/ar/process","name":"منهجية كاليبرو: من الرسم إلى التركيب في ست خطوات","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"ar-AE","breadcrumb":{"@id":"https://calibro.ae/ar/process#crumbs"}},{"@type":"BreadcrumbList","@id":"https://calibro.ae/ar/process#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":"https://calibro.ae/ar"},{"@type":"ListItem","position":2,"name":"من الرسم إلى التركيب، في ست خطوات","item":"https://calibro.ae/ar/process"}]},{"@type":"FAQPage","@id":"https://calibro.ae/ar/process#faq","mainEntity":[{"@type":"Question","name":"كم يستغرق مشروع أثاث حسب الطلب؟","acceptedAnswer":{"@type":"Answer","text":"يعتمد على حجم الحزمة والخامات والاعتمادات. يُتفق على البرنامج الزمني عند الطلب مع تحديد نقاط التوقف، ويُتابَع مقابل الاعتمادات أثناء التنفيذ. اطلبوا البرنامج مع عرض السعر."}},{"@type":"Question","name":"هل يمكن تغيير التصميم بعد الطلب؟","acceptedAnswer":{"@type":"Answer","text":"نعم، قبل نقطة التوقف المعنية. يُسعَّر التغيير ويُجدوَل، ولا يُنفَّذ إلا بعد موافقة المصمم الخطية."}},{"@type":"Question","name":"من يركّب الأثاث؟","acceptedAnswer":{"@type":"Answer","text":"فريق تركيب كاليبرو بالتنسيق مع المقاول الرئيسي أو فريق موقع العميل، مع إغلاق قائمة الملاحظات عند التسليم."}}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

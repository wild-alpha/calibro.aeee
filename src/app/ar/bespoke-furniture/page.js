import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "أثاث حسب الطلب لمصممي الديكور في دبي | كاليبرو",
  description:
    "أرائك ومقاعد وطاولات وأسرّة وخزائن تُصنع وفق رسوماتكم في دبي: رسومات تنفيذية وعيّنات ونماذج أولية تُعتمد قبل الإنتاج في ورش شريكة مدقَّقة في الإمارات.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/ar/bespoke-furniture",
    languages: {
      "ar-AE": "https://calibro.ae/ar/bespoke-furniture",
      "en-AE": "https://calibro.ae/bespoke-furniture",
      "x-default": "https://calibro.ae/bespoke-furniture",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "أثاث حسب الطلب لمصممي الديكور في دبي | كاليبرو",
    description:
      "أرائك ومقاعد وطاولات وأسرّة وخزائن تُصنع وفق رسوماتكم في دبي: رسومات تنفيذية وعيّنات ونماذج أولية تُعتمد قبل الإنتاج في ورش شريكة مدقَّقة في الإمارات.",
    url: "https://calibro.ae/ar/bespoke-furniture",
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

export default function ArBespokeFurniturePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/ar/bespoke-furniture#page","url":"https://calibro.ae/ar/bespoke-furniture","name":"أثاث حسب الطلب لمصممي الديكور في دبي | كاليبرو","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"ar-AE","breadcrumb":{"@id":"https://calibro.ae/ar/bespoke-furniture#crumbs"}},{"@type":"Service","@id":"https://calibro.ae/ar/bespoke-furniture#service","name":"الأثاث حسب الطلب","url":"https://calibro.ae/ar/bespoke-furniture","provider":{"@id":"https://calibro.ae/#org"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"description":"تصنع كاليبرو الأثاث المتحرك للمهندسين المعماريين ومصممي الديكور وعملائهم في الإمارات: الأرائك والمقاعد، طاولات الطعام والقهوة، الأسرّة وألواح الرأس، الكونسولات والخزائن. تُفصَّل كل قطعة في رسم تنفيذي، وتُعتمد بعيّنات التشطيبات المحددة، وتُصنع لها نماذج أولية إن كانت حرجة، ثم تُنتَج في ورشة شريكة مدقَّقة في الإمارات وتركّبها كاليبرو."},{"@type":"BreadcrumbList","@id":"https://calibro.ae/ar/bespoke-furniture#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":"https://calibro.ae/ar"},{"@type":"ListItem","position":2,"name":"الأثاث حسب الطلب","item":"https://calibro.ae/ar/bespoke-furniture"}]},{"@type":"FAQPage","@id":"https://calibro.ae/ar/bespoke-furniture#faq","mainEntity":[{"@type":"Question","name":"هل تصنعون قطعة واحدة أم حزماً كاملة؟","acceptedAnswer":{"@type":"Answer","text":"كلاهما. تصنع كاليبرو قطعة مميزة واحدة وفق رسم المصمم، كما تنفّذ حزم أثاث كاملة لمسكن أو استقبال أو مكان عمل ضمن برنامج زمني واحد."}},{"@type":"Question","name":"ماذا تحتاجون من المصمم لتقديم عرض السعر؟","acceptedAnswer":{"@type":"Answer","text":"رسومات كل قطعة (مساقط وواجهات وقطاعات، أو صورة مرجعية بالأبعاد)، وجدول التشطيبات أو المواصفات، والكميات والبرنامج الزمني. يفيد جدول الكميات لكنه ليس شرطاً."}},{"@type":"Question","name":"أين يُصنع الأثاث؟","acceptedAnswer":{"@type":"Answer","text":"في ورش شريكة مدقَّقة في الإمارات تُختار بحسب خامات المشروع وحجمه. لا تملك كاليبرو مصنعاً؛ بل تملك الرسومات التنفيذية والإشراف والفحوصات عند نقاط التوقف وقرار الإفراج."}}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

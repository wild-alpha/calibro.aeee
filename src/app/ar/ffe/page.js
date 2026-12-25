import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "توريد وشراء تجهيزات FF&E التعاقدية في دبي | كاليبرو",
  description:
    "حزم FF&E للمساكن والاستقبالات وأماكن العمل والفنادق في الإمارات: قطع حسب الطلب وفق الرسم، وبنود محددة تُشترى وتُفحص، ببرنامج واحد وعقد واحد.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/ar/ffe",
    languages: {
      "ar-AE": "https://calibro.ae/ar/ffe",
      "en-AE": "https://calibro.ae/ffe",
      "x-default": "https://calibro.ae/ffe",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "توريد وشراء تجهيزات FF&E التعاقدية في دبي | كاليبرو",
    description:
      "حزم FF&E للمساكن والاستقبالات وأماكن العمل والفنادق في الإمارات: قطع حسب الطلب وفق الرسم، وبنود محددة تُشترى وتُفحص، ببرنامج واحد وعقد واحد.",
    url: "https://calibro.ae/ar/ffe",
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

export default function ArFfePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/ar/ffe#page","url":"https://calibro.ae/ar/ffe","name":"توريد وشراء تجهيزات FF&E التعاقدية في دبي | كاليبرو","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"ar-AE","breadcrumb":{"@id":"https://calibro.ae/ar/ffe#crumbs"}},{"@type":"Service","@id":"https://calibro.ae/ar/ffe#service","name":"تجهيزات FF&E التعاقدية","url":"https://calibro.ae/ar/ffe","provider":{"@id":"https://calibro.ae/#org"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"description":"تورّد كاليبرو حزم FF&E متكاملة في دبي والإمارات: قطع حسب الطلب تُصنع وفق رسومات المصمم، وبنود محددة تُشترى وتُفحص، وتُسلَّم جميعها ببرنامج واحد وعقد واحد. النطاقات المعتادة: المساكن الخاصة والبنتهاوسات، استقبالات المباني، أماكن العمل، والمناطق العامة في الفنادق."},{"@type":"BreadcrumbList","@id":"https://calibro.ae/ar/ffe#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":"https://calibro.ae/ar"},{"@type":"ListItem","position":2,"name":"التأثيث والتجهيز","item":"https://calibro.ae/ar/ffe"}]},{"@type":"FAQPage","@id":"https://calibro.ae/ar/ffe#faq","mainEntity":[{"@type":"Question","name":"ما الفرق بين FF&E وOS&E؟","acceptedAnswer":{"@type":"Answer","text":"FF&E هي الأثاث والتجهيزات والمعدات التي تؤثث المكان: الأثاث المتحرك والنجارة الثابتة والإضاءة والأعمال الفنية والإكسسوارات. أما OS&E فهي مستلزمات التشغيل: البياضات وأدوات المائدة ومعدات خدمات الغرف. تورّد كاليبرو FF&E، وتُضاف OS&E باتفاق المشروع فقط."}},{"@type":"Question","name":"من يتحمّل عقد حزمة FF&E؟","acceptedAnswer":{"@type":"Answer","text":"كاليبرو. تقع القطع المصنوعة والبنود المشتراة تحت عقد واحد وبرنامج واحد، فتكون جهة المسؤولية واحدة عن المواصفات والتوصيل والتركيب والملاحظات."}},{"@type":"Question","name":"هل تورّدون تجهيزات الفنادق؟","acceptedAnswer":{"@type":"Answer","text":"نعم، للمناطق العامة والاستقبالات، ببناء بمواصفات تعاقدية وإسفنج وأقمشة مقاومة للحريق حين يحددها المشروع، ونماذج تُعتمد قبل التنفيذ. مراجع كاليبرو الفندقية حتى الآن استقبالات وردهات؛ وتُسعَّر برامج غرف النزلاء مشروعاً بمشروع."}}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

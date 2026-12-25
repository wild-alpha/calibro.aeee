import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "أعمال نجارة حسب الطلب للتصميم الداخلي في دبي | كاليبرو",
  description:
    "خزائن ملابس وتكسيات جدران ووحدات مغاسل ومكاتب استقبال مفصَّلة على قياس العمارة الداخلية، تُصنع في ورش شريكة مدقَّقة في الإمارات وتركّبها كاليبرو.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/ar/joinery",
    languages: {
      "ar-AE": "https://calibro.ae/ar/joinery",
      "en-AE": "https://calibro.ae/joinery",
      "x-default": "https://calibro.ae/joinery",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "أعمال نجارة حسب الطلب للتصميم الداخلي في دبي | كاليبرو",
    description:
      "خزائن ملابس وتكسيات جدران ووحدات مغاسل ومكاتب استقبال مفصَّلة على قياس العمارة الداخلية، تُصنع في ورش شريكة مدقَّقة في الإمارات وتركّبها كاليبرو.",
    url: "https://calibro.ae/ar/joinery",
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

export default function ArJoineryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://calibro.ae/ar/joinery#page","url":"https://calibro.ae/ar/joinery","name":"أعمال نجارة حسب الطلب للتصميم الداخلي في دبي | كاليبرو","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"ar-AE","breadcrumb":{"@id":"https://calibro.ae/ar/joinery#crumbs"}},{"@type":"Service","@id":"https://calibro.ae/ar/joinery#service","name":"أعمال النجارة","url":"https://calibro.ae/ar/joinery","provider":{"@id":"https://calibro.ae/#org"},"areaServed":{"@type":"Country","name":"United Arab Emirates"},"description":"تنفّذ كاليبرو أعمال النجارة الثابتة للمساكن والاستقبالات وأماكن العمل في دبي والإمارات: خزائن الملابس وغرف الملابس، تكسيات الجدران والأسقف، وحدات المغاسل، جدران التلفاز ومكاتب الاستقبال. نرفع قياسات الموقع، ونفصّل الرسومات التنفيذية على الأبعاد كما نُفِّذت، ونعتمد عيّنات التشطيبات، ونصنع في ورش شريكة مدقَّقة ونركّب."},{"@type":"BreadcrumbList","@id":"https://calibro.ae/ar/joinery#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":"https://calibro.ae/ar"},{"@type":"ListItem","position":2,"name":"أعمال النجارة","item":"https://calibro.ae/ar/joinery"}]},{"@type":"FAQPage","@id":"https://calibro.ae/ar/joinery#faq","mainEntity":[{"@type":"Question","name":"هل ترفعون قياسات الموقع قبل التصنيع؟","acceptedAnswer":{"@type":"Answer","text":"نعم. تُفصَّل النجارة الثابتة على رفع مساحي للموقع لا على الرسم المعماري وحده، لتلتقي الخزائن والتكسيات والمغاسل بالجدران والأرضيات والخدمات كما نُفِّذت."}},{"@type":"Question","name":"هل تعملون كمقاول نجارة من الباطن؟","acceptedAnswer":{"@type":"Answer","text":"نعم. تورّد كاليبرو وتركّب النجارة والأثاث المتحرك كحزمة واحدة ضمن برنامج المقاول، مع رسومات تنفيذية تُعتمد من المصمم ونقاط توقف يُتفق عليها مع فريق الموقع."}},{"@type":"Question","name":"أي التشطيبات يمكن تحديدها؟","acceptedAnswer":{"@type":"Answer","text":"قشرة خشب طبيعية ومعاد تكوينها، صبغات وزيوت ولاكيه، لامينيت، أسطح حجرية، حليات معدنية وإضاءة مدمجة؛ تُعتمد كل منها بعيّنة قبل الإنتاج."}}]},{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","telephone":"+971586045588","email":"info@calibro.ae","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"}},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "اتصل بكاليبرو | أثاث حسب الطلب وتجهيزات FF&E، دبي",
  description:
    "أرسلوا رسوماتكم أو جدول الكميات إلى كاليبرو في دبي، ونردّ بالأسئلة ومنهجية التنفيذ والجدول الزمني. واتساب +971 58 604 5588.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/ar/contact",
    languages: {
      "ar-AE": "https://calibro.ae/ar/contact",
      "en-AE": "https://calibro.ae/contact",
      "x-default": "https://calibro.ae/contact",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "اتصل بكاليبرو | أثاث حسب الطلب وتجهيزات FF&E، دبي",
    description:
      "أرسلوا رسوماتكم. تردّ كاليبرو بالأسئلة ومنهجية التنفيذ والجدول الزمني.",
    url: "https://calibro.ae/ar/contact",
    type: "website",
    siteName: "Calibro",
    locale: "ar_AE",
    alternateLocale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-home.jpg",
        width: 1200,
        height: 630,
        alt: "غرفة المعيشة في بنتهاوس إل بريمو بأثاث من صنع كاليبرو",
      },
    ],
  },
};

export default function ArContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{"@context":"https://schema.org","@graph":[{"@type":"ContactPage","@id":"https://calibro.ae/ar/contact#page","url":"https://calibro.ae/ar/contact","name":"اتصل بكاليبرو","isPartOf":{"@id":"https://calibro.ae/#site"},"inLanguage":"ar-AE","mainEntity":{"@id":"https://calibro.ae/#studio"},"breadcrumb":{"@id":"https://calibro.ae/ar/contact#crumbs"}},{"@type":"BreadcrumbList","@id":"https://calibro.ae/ar/contact#crumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":"https://calibro.ae/ar"},{"@type":"ListItem","position":2,"name":"اتصل بنا","item":"https://calibro.ae/ar/contact"}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

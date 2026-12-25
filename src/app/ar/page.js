import HeroSection from "./HeroSection";
import Body from "./Body";
export const metadata = {
  title: "أثاث حسب الطلب وتجهيزات FF&E تعاقدية في دبي | كاليبرو",
  description:
    "كاليبرو استوديو في دبي للأثاث حسب الطلب وأعمال النجارة وتجهيزات FF&E التعاقدية، يُنفَّذ وفق رسومات المصممين في ورش شريكة مدقَّقة في الإمارات.",
  robots: "max-image-preview:large",
  alternates: {
    canonical: "https://calibro.ae/ar",
    languages: {
      "ar-AE": "https://calibro.ae/ar",
      "en-AE": "https://calibro.ae/",
      "x-default": "https://calibro.ae/",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "أثاث حسب الطلب وتجهيزات FF&E تعاقدية في دبي | كاليبرو",
    description:
      "أثاث وأعمال نجارة وتجهيزات FF&E تُنفَّذ وفق رسومات المهندسين المعماريين ومصممي الديكور. كما رُسم تماماً.",
    url: "https://calibro.ae/ar",
    type: "website",
    siteName: "Calibro",
    locale: "ar_AE",
    alternateLocale: "en_AE",
    images: [
      {
        url: "https://calibro.ae/img/og/calibro-home.jpg",
        width: 1200,
        height: 630,
        alt: "غرفة المعيشة في بنتهاوس إل بريمو بوسط مدينة دبي بأثاث حسب الطلب من صنع كاليبرو",
      },
    ],
  },
};

export default function ArPage() {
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
            '{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://calibro.ae/#org","name":"Calibro","alternateName":["Calibro Furniture","Calibro Furniture Trading","كاليبرو"],"legalName":"Calibro Furniture Trading FZE","url":"https://calibro.ae/","foundingDate":"2025","email":"info@calibro.ae","telephone":"+971586045588","slogan":"Exactly as drawn.","image":"https://calibro.ae/img/og/calibro-home.jpg","description":"كاليبرو استوديو في دبي للأثاث حسب الطلب وأعمال النجارة وتجهيزات FF&E التعاقدية. يأخذ رسومات المهندسين المعماريين ومصممي الديكور ويسلّمها قطعاً منفَّذة: مفصَّلة في رسومات تنفيذية، معتمدة بالعيّنات، مصنوعة في ورش شريكة مدقَّقة في الإمارات، مركَّبة ومتابَعة بعد التسليم. تأسست Calibro Furniture Trading FZE عام 2025 على خبرة فريق تتجاوز 18 عاماً، ومقر الاستوديو في جبل علي.","address":{"@type":"PostalAddress","streetAddress":"47 Street, Jebel Ali Industrial Area","addressLocality":"Dubai","addressCountry":"AE"},"areaServed":[{"@type":"City","name":"Dubai"},{"@type":"Country","name":"United Arab Emirates"}],"knowsAbout":[{"@type":"Thing","name":"Bespoke furniture"},{"@type":"Thing","name":"Joinery"},{"@type":"Thing","name":"Contract FF&E"},{"@type":"Thing","name":"Value engineering"}],"contactPoint":{"@type":"ContactPoint","contactType":"sales","telephone":"+971586045588","email":"info@calibro.ae","availableLanguage":["en","ar"]}},{"@type":"WebPage","@id":"https://calibro.ae/ar#page","url":"https://calibro.ae/ar","name":"أثاث حسب الطلب وتجهيزات FF&E تعاقدية في دبي | كاليبرو","isPartOf":{"@id":"https://calibro.ae/#site"},"about":{"@id":"https://calibro.ae/#org"},"inLanguage":"ar-AE"},{"@type":"FAQPage","@id":"https://calibro.ae/ar#faq","mainEntity":[{"@type":"Question","name":"هل تملك كاليبرو مصنعاً خاصاً بها؟","acceptedAnswer":{"@type":"Answer","text":"لا. تُنتج كاليبرو من خلال ورش شريكة مدقَّقة في الإمارات، تُختار لكل مشروع بحسب خاماته وحجمه. وتتولى كاليبرو الهندسة والرسومات التنفيذية وضبط الجودة والتوصيل والتركيب، وتبقى جهة المسؤولية الواحدة أمام العميل."}},{"@type":"Question","name":"هل تعملون وفق رسومات مصمم الديكور؟","acceptedAnswer":{"@type":"Answer","text":"نعم. تبدأ معظم المشاريع من رسومات المهندس المعماري أو مصمم الديكور ومواصفاته. تفصّل كاليبرو كل قطعة في رسومات تنفيذية وتعيدها للاعتماد قبل أن يُصنع أي شيء."}},{"@type":"Question","name":"ما أنواع المشاريع التي تنفّذها كاليبرو؟","acceptedAnswer":{"@type":"Answer","text":"مساكن خاصة وبنتهاوسات وفلل، واستقبالات المباني وأماكن العمل في دبي، منها إل بريمو، وصبحا – برج S، وجراند بلو تاور 1، ودبي هيلز فيروايز، ومكتب بمساحة 2,185 م² في فيجن تاور."}},{"@type":"Question","name":"أين يقع مقر كاليبرو؟","acceptedAnswer":{"@type":"Answer","text":"استوديو كاليبرو في شارع 47 بمنطقة جبل علي الصناعية في دبي، بموعد مسبق. الشركة هي كاليبرو لتجارة الأثاث م.م.ح، المرخّصة في المنطقة الحرة بعجمان (رخصة رقم 53390)."}}]},{"@type":"WebSite","@id":"https://calibro.ae/#site","name":"Calibro","url":"https://calibro.ae/","publisher":{"@id":"https://calibro.ae/#org"}}]}',
        }}
      />
      <main id="main">
        <HeroSection />
        <Body />
      </main>
    </>
  );
}

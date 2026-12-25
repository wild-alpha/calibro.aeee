export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"مسار التنقّل"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/ar"}>{"الرئيسية"}</a>
            </li>
            <li aria-current={"page"}>{"الاستوديو"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"الاستوديو"}
        </h1>
        <p className={"answer"}>
          {
            "كاليبرو استوديو في دبي للأثاث حسب الطلب وأعمال النجارة وتجهيزات FF&E التعاقدية. يأخذ رسومات المهندسين المعماريين ومصممي الديكور ويسلّمها قطعاً منفَّذة: مفصَّلة في رسومات تنفيذية، معتمدة بالعيّنات، مصنوعة في ورش شريكة مدقَّقة في الإمارات، مركَّبة ومتابَعة بعد التسليم. تأسست شركة كاليبرو لتجارة الأثاث م.م.ح عام 2025 بخبرة فريق تتجاوز 18 عاماً، واستوديوها في جبل علي."
          }
        </p>
        <div
          className={
            "side actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
          }
        >
          <a className={"btn"} href={"/ar/contact"}>
            {"ابدأ مشروعاً"}
          </a>
          <a className={"link"} href={"/ar/projects"}>
            {"المشاريع"}
          </a>
        </div>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"الشركة"}</dt>
          <dd>
            {"كاليبرو لتجارة الأثاث م.م.ح، المنطقة الحرة بعجمان، رخصة 53390"}
          </dd>
        </div>
        <div>
          <dt>{"التأسيس"}</dt>
          <dd>{"2025، بخبرة فريق تتجاوز 18 عاماً"}</dd>
        </div>
        <div>
          <dt>{"الاستوديو"}</dt>
          <dd>{"شارع 47، منطقة جبل علي الصناعية، دبي"}</dd>
        </div>
        <div>
          <dt>{"الإنتاج"}</dt>
          <dd>{"ورش شريكة مدقَّقة في الإمارات"}</dd>
        </div>
      </dl>
    </section>
  );
}

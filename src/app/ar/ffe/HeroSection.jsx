export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"مسار التنقّل"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/ar"}>{"الرئيسية"}</a>
            </li>
            <li aria-current={"page"}>{"التأثيث والتجهيز"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"تجهيزات FF&E التعاقدية: حزمة واحدة، تُصنع وتُورَّد"}
        </h1>
        <p className={"answer"}>
          {
            "تورّد كاليبرو حزم FF&E متكاملة في دبي والإمارات: قطع حسب الطلب تُصنع وفق رسومات المصمم، وبنود محددة تُشترى وتُفحص، وتُسلَّم جميعها ببرنامج واحد وعقد واحد. النطاقات المعتادة: المساكن الخاصة والبنتهاوسات، استقبالات المباني، أماكن العمل، والمناطق العامة في الفنادق."
          }
        </p>
        <div
          className={
            "side actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
          }
        >
          <a className={"btn"} href={"/ar/contact"}>
            {"أرسل جدول التجهيزات"}
          </a>
          <a className={"link"} href={"/ar/projects"}>
            {"المشاريع"}
          </a>
        </div>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"النطاق"}</dt>
          <dd>{"قطع حسب الطلب وبنود مشتراة، بعقد واحد"}</dd>
        </div>
        <div>
          <dt>{"المواصفات"}</dt>
          <dd>{"تُورَّد كما حُدِّدت، أو بدائل تُعتمد خطياً"}</dd>
        </div>
        <div>
          <dt>{"البرنامج"}</dt>
          <dd>{"برنامج توصيل وتركيب واحد"}</dd>
        </div>
        <div>
          <dt>{"المسؤولية"}</dt>
          <dd>{"كاليبرو، من الجدول حتى قائمة الملاحظات"}</dd>
        </div>
      </dl>
    </section>
  );
}

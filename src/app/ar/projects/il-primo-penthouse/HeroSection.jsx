export default function HeroSection() {
  return (
    <header className={"page-hero wrap tw:px-(--m)"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"مسار التنقّل"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/ar"}>{"الرئيسية"}</a>
            </li>
            <li>
              <a href={"/ar/projects"}>{"المشاريع"}</a>
            </li>
            <li aria-current={"page"}>{"بنتهاوس إل بريمو"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"بنتهاوس إل بريمو، وسط مدينة دبي"}
        </h1>
        <p className={"answer"}>
          {
            "حزمة أثاث حسب الطلب كاملة لبنتهاوس بمساحة 492 م² في برج إل بريمو بوسط مدينة دبي، هندستها وأنتجتها كاليبرو وفق التصميم الداخلي لمكتب WEDO Interiors: أرائك معيارية وكراسي استرخاء لغرفة المعيشة، وطاولة الطعام وكراسيها، والأسرّة المنجَّدة وألواح الرأس في الأجنحة الخاصة."
          }
        </p>
        <div
          className={
            "side actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
          }
        >
          <a className={"btn"} href={"/ar/contact"}>
            {"ابدأ مشروعاً مشابهاً"}
          </a>
        </div>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"الموقع"}</dt>
          <dd>{"برج إل بريمو، وسط مدينة دبي"}</dd>
        </div>
        <div>
          <dt>{"التصميم الداخلي"}</dt>
          <dd>
            <span lang={"en"}>{"WEDO Interiors"}</span>
          </dd>
        </div>
        <div>
          <dt>{"نطاق كاليبرو"}</dt>
          <dd>{"هندسة وإنتاج الأثاث حسب الطلب"}</dd>
        </div>
        <div>
          <dt>{"المساحة"}</dt>
          <dd>{"492 م²"}</dd>
        </div>
      </dl>
    </header>
  );
}

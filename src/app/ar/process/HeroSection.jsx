export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"مسار التنقّل"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/ar"}>{"الرئيسية"}</a>
            </li>
            <li aria-current={"page"}>{"من الرسم إلى التركيب، في ست خطوات"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"من الرسم إلى التركيب، في ست خطوات"}
        </h1>
        <p className={"answer"}>
          {
            "يمرّ كل مشروع في كاليبرو بالخطوات الست نفسها: مراجعة الرسومات، الرسومات التنفيذية، العيّنات والنماذج الأولية، الإنتاج، ضبط الجودة، ثم التركيب. تنتهي كل خطوة باعتماد موقَّع، ولا يُصنع شيء ولا يُغيَّر من دون موافقة المصمم الخطية. الرسم هو العقد."
          }
        </p>
        <div
          className={
            "side actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
          }
        >
          <a className={"btn"} href={"/ar/contact"}>
            {"أرسل رسوماتك"}
          </a>
          <a className={"link"} href={"/ar/projects"}>
            {"المشاريع"}
          </a>
        </div>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"الخطوات"}</dt>
          <dd>{"ست، تُغلق كل منها باعتماد"}</dd>
        </div>
        <div>
          <dt>{"نقاط التوقف"}</dt>
          <dd>{"ست محطات فحص قبل الإفراج"}</dd>
        </div>
        <div>
          <dt>{"الإفراج"}</dt>
          <dd>{"درجة من 100، ولا يغادر الورشة ما دون 90"}</dd>
        </div>
        <div>
          <dt>{"التغييرات"}</dt>
          <dd>{"بموافقة المصمم الخطية فقط"}</dd>
        </div>
      </dl>
    </section>
  );
}

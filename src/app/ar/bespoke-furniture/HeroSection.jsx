export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"مسار التنقّل"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/ar"}>{"الرئيسية"}</a>
            </li>
            <li aria-current={"page"}>{"الأثاث حسب الطلب"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"أثاث حسب الطلب يُصنع وفق رسوماتكم، في دبي"}
        </h1>
        <p className={"answer"}>
          {
            "تصنع كاليبرو الأثاث المتحرك للمهندسين المعماريين ومصممي الديكور وعملائهم في الإمارات: الأرائك والمقاعد، طاولات الطعام والقهوة، الأسرّة وألواح الرأس، الكونسولات والخزائن. تُفصَّل كل قطعة في رسم تنفيذي، وتُعتمد بعيّنات التشطيبات المحددة، وتُصنع لها نماذج أولية إن كانت حرجة، ثم تُنتَج في ورشة شريكة مدقَّقة في الإمارات وتركّبها كاليبرو."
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
          <dt>{"تُصنع وفق"}</dt>
          <dd>{"رسوماتكم وجدول التشطيبات"}</dd>
        </div>
        <div>
          <dt>{"تُعتمد"}</dt>
          <dd>{"الرسومات التنفيذية والعيّنات والنماذج الأولية"}</dd>
        </div>
        <div>
          <dt>{"تُنتَج في"}</dt>
          <dd>{"ورش شريكة مدقَّقة في الإمارات"}</dd>
        </div>
        <div>
          <dt>{"التركيب"}</dt>
          <dd>{"بفريق كاليبرو في الموقع"}</dd>
        </div>
      </dl>
    </section>
  );
}

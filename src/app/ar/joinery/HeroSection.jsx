export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"مسار التنقّل"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/ar"}>{"الرئيسية"}</a>
            </li>
            <li aria-current={"page"}>{"أعمال النجارة"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"أعمال نجارة مفصَّلة على قياس العمارة الداخلية"}
        </h1>
        <p className={"answer"}>
          {
            "تنفّذ كاليبرو أعمال النجارة الثابتة للمساكن والاستقبالات وأماكن العمل في دبي والإمارات: خزائن الملابس وغرف الملابس، تكسيات الجدران والأسقف، وحدات المغاسل، جدران التلفاز ومكاتب الاستقبال. نرفع قياسات الموقع، ونفصّل الرسومات التنفيذية على الأبعاد كما نُفِّذت، ونعتمد عيّنات التشطيبات، ونصنع في ورش شريكة مدقَّقة ونركّب."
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
          <dt>{"تُفصَّل على"}</dt>
          <dd>{"رفع مساحي للموقع، لا الرسم المعماري وحده"}</dd>
        </div>
        <div>
          <dt>{"تُعتمد"}</dt>
          <dd>{"الرسومات التنفيذية وعيّنات التشطيبات"}</dd>
        </div>
        <div>
          <dt>{"تُنتَج في"}</dt>
          <dd>{"ورش شريكة مدقَّقة في الإمارات"}</dd>
        </div>
        <div>
          <dt>{"التركيب"}</dt>
          <dd>{"بفريق كاليبرو وفق برنامج المقاول"}</dd>
        </div>
      </dl>
    </section>
  );
}

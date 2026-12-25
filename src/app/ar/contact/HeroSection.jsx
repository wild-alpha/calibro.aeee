export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"مسار التنقّل"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/ar"}>{"الرئيسية"}</a>
            </li>
            <li aria-current={"page"}>{"اتصل بنا"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"أرسل رسوماتك"}
        </h1>
        <p className={"answer"}>
          {
            "رسومات أو مواصفات أو جدول كميات أو رسم أولي: أرسلوا ما لديكم. تردّ كاليبرو بالأسئلة ومنهجية التنفيذ والجدول الزمني خلال يومي عمل عادةً. وللسؤال السريع، واتساب أو اتصال بالاستوديو."
          }
        </p>
      </div>
    </section>
  );
}

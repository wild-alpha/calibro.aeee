export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"مسار التنقّل"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/ar"}>{"الرئيسية"}</a>
            </li>
            <li aria-current={"page"}>{"المشاريع"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"المشاريع"}
        </h1>
        <p className={"answer"}>
          {
            "ثمانية مشاريع أثاث حسب الطلب وتجهيزات FF&E نُفِّذت في دبي، هندستها وأنتجتها كاليبرو وفق رسومات المهندس المعماري أو مصمم الديكور ونُسبت إليه: ستة مساكن وبنتهاوسات، ومكتب خاص بمساحة 2,185 م²، واستقبال فندقي."
          }
        </p>
      </div>
    </section>
  );
}

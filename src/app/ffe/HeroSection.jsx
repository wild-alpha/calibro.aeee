export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Contract FF&E"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"Contract furniture and FF&E: one package, made and procured"}
        </h1>
        <p className={"answer"}>
          {
            "Calibro is an FF&E supplier and procurement partner in Dubai: it supplies contract furniture and complete FF&E packages across the UAE: bespoke pieces made to the designer's drawings, specified items procured and checked, all delivered to one programme under one contract. Typical scopes are private residences and penthouses, building receptions, workplaces and hotel public areas."
          }
        </p>
        <div
          className={
            "side actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
          }
        >
          <a className={"btn"} href={"/contact"}>
            {"Send your schedule"}
          </a>
          <a className={"link"} href={"/projects"}>
            {"See the projects"}
          </a>
        </div>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Scope"}</dt>
          <dd>{"Bespoke pieces plus procured items, one contract"}</dd>
        </div>
        <div>
          <dt>{"Specification"}</dt>
          <dd>{"Sourced as named, or alternatives approved in writing"}</dd>
        </div>
        <div>
          <dt>{"Programme"}</dt>
          <dd>{"One delivery and installation programme"}</dd>
        </div>
        <div>
          <dt>{"Responsibility"}</dt>
          <dd>{"Calibro, from schedule to snag list"}</dd>
        </div>
      </dl>
    </section>
  );
}

export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Value engineering"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"Value engineering that keeps the design intent"}
        </h1>
        <p className={"answer"}>
          {
            "Value engineering at Calibro changes what does not show: substrates, construction methods, hardware, material yield and logistics. The visible design, the finishes and the proportions stay as drawn, and every proposed change is submitted to the designer for written approval before it is made."
          }
        </p>
        <div
          className={
            "side actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
          }
        >
          <a className={"btn"} href={"/contact"}>
            {"Send your BOQ"}
          </a>
        </div>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Principle"}</dt>
          <dd>{"Engineer the hidden, protect the seen"}</dd>
        </div>
        <div>
          <dt>{"When"}</dt>
          <dd>{"At the drawings review, before the quotation is fixed"}</dd>
        </div>
        <div>
          <dt>{"Record"}</dt>
          <dd>{"A value-engineering register, issued with the quotation"}</dd>
        </div>
        <div>
          <dt>{"Approval"}</dt>
          <dd>{"The designer's, in writing, for every change"}</dd>
        </div>
      </dl>
    </section>
  );
}

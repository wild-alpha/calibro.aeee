export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"For interior designers"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {
            "Working with Calibro: a guide for interior designers and architects"
          }
        </h1>
        <p className={"answer"}>
          {
            "You draw it; Calibro builds it as drawn. This page sets out what to send, what comes back, how shop drawings and samples are approved, how value engineering is kept under your control, and how your design is credited. It applies to a single feature piece and to a complete FF&E package."
          }
        </p>
        <div
          className={
            "side actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
          }
        >
          <a className={"btn"} href={"/contact"}>
            {"Send your drawings"}
          </a>
        </div>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Your drawing"}</dt>
          <dd>{"Is the contract"}</dd>
        </div>
        <div>
          <dt>{"Approvals"}</dt>
          <dd>
            {"Shop drawings, samples, prototypes, changes: yours, in writing"}
          </dd>
        </div>
        <div>
          <dt>{"Value engineering"}</dt>
          <dd>{"Proposed in a register, never assumed"}</dd>
        </div>
        <div>
          <dt>{"Credit"}</dt>
          <dd>{"The design is yours; Calibro is credited for production"}</dd>
        </div>
      </dl>
    </section>
  );
}

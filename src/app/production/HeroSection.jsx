export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Production"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"Made in audited UAE partner workshops, to Calibro's drawings"}
        </h1>
        <p className={"answer"}>
          {
            "Calibro does not own a factory. Production is placed with audited partner workshops in the UAE, selected for each project's materials, scale and programme. Calibro owns the shop drawings, the supervision, the hold-point inspections and the release decision, and remains the single point of responsibility from the first drawing to aftercare."
          }
        </p>
        <div
          className={
            "side actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
          }
        >
          <a className={"btn"} href={"/contact"}>
            {"Start a project"}
          </a>
        </div>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Workshops"}</dt>
          <dd>{"Audited UAE partners, chosen per project"}</dd>
        </div>
        <div>
          <dt>{"Disciplines"}</dt>
          <dd>{"Joinery, upholstery, metalwork, stone, finishing"}</dd>
        </div>
        <div>
          <dt>{"Inspection"}</dt>
          <dd>{"Six hold points, by Calibro"}</dd>
        </div>
        <div>
          <dt>{"Release"}</dt>
          <dd>{"100-point score, nothing below 90 leaves"}</dd>
        </div>
      </dl>
    </section>
  );
}

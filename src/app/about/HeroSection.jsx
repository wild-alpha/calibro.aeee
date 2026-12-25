export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Studio"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"The studio"}
        </h1>
        <p className={"answer"}>
          {
            "Calibro is a Dubai studio for bespoke and custom furniture, joinery and contract FF&E. It takes the drawings of architects and interior designers and delivers them as built pieces: detailed in shop drawings, sampled and approved, produced in audited UAE partner workshops, installed and looked after. Calibro Furniture Trading FZE was founded in 2025 on 18+ years of team experience, with a studio in Jebel Ali."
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
          <dt>{"Company"}</dt>
          <dd>
            {"Calibro Furniture Trading FZE, Ajman Free Zone, licence 53390"}
          </dd>
        </div>
        <div>
          <dt>{"Founded"}</dt>
          <dd>{"2025, on 18+ years of team experience"}</dd>
        </div>
        <div>
          <dt>{"Studio"}</dt>
          <dd>{"47 Street, Jebel Ali Industrial Area, Dubai"}</dd>
        </div>
        <div>
          <dt>{"Production"}</dt>
          <dd>{"Audited partner workshops in the UAE"}</dd>
        </div>
      </dl>
    </section>
  );
}

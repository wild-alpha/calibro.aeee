export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Joinery"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"Bespoke joinery, detailed to the interior architecture"}
        </h1>
        <p className={"answer"}>
          {
            "Calibro delivers bespoke and custom joinery for residences, receptions and workplaces in Dubai and the UAE: wardrobes and dressing rooms, wall and ceiling panelling, vanities, media walls and reception desks. We survey the site, detail shop drawings against the dimensions as built, sample the finishes, produce in audited partner workshops and install."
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
          <a className={"link"} href={"/projects"}>
            {"See the projects"}
          </a>
        </div>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Detailed against"}</dt>
          <dd>{"A site survey, not the architectural drawing alone"}</dd>
        </div>
        <div>
          <dt>{"Signed off"}</dt>
          <dd>{"Shop drawings and finish samples"}</dd>
        </div>
        <div>
          <dt>{"Produced in"}</dt>
          <dd>{"Audited UAE partner workshops"}</dd>
        </div>
        <div>
          <dt>{"Installed by"}</dt>
          <dd>{"Calibro, to the contractor's programme"}</dd>
        </div>
      </dl>
    </section>
  );
}

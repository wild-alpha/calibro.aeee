export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Installation and aftercare"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"Delivered, installed and looked after"}
        </h1>
        <p className={"answer"}>
          {
            "Calibro delivers, installs and hands over the furniture and joinery it makes and procures, across the UAE: one team from the workshop to the closed snag list, and aftercare once the space is in use."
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
          <dt>{"Delivery"}</dt>
          <dd>{"Across the UAE, to the site's programme"}</dd>
        </div>
        <div>
          <dt>{"Installation"}</dt>
          <dd>{"Calibro's own team, coordinated with the contractor"}</dd>
        </div>
        <div>
          <dt>{"Handover"}</dt>
          <dd>{"Snag list closed, care guidance issued"}</dd>
        </div>
        <div>
          <dt>{"Aftercare"}</dt>
          <dd>{"One contact for adjustments and repairs"}</dd>
        </div>
      </dl>
    </section>
  );
}

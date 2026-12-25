export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Journal"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"Journal"}
        </h1>
        <p className={"answer"}>
          {
            "Guides for architects, interior designers and procurement teams, written from Calibro's own process rather than from a brochure: how long FF&E takes in the UAE, how value engineering is done without changing the design, what to put in a set of shop drawings, and how to specify for the Gulf."
          }
        </p>
      </div>
    </section>
  );
}

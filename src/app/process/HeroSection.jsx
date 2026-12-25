export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Process"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"From drawing to installation, in six steps"}
        </h1>
        <p className={"answer"}>
          {
            "Every Calibro project follows the same six steps: drawings review, shop drawings, samples and prototypes, production, quality control and installation. Each step ends in a sign-off, and nothing is made or changed without the designer's written approval. The drawing is the contract."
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
          <dt>{"Steps"}</dt>
          <dd>{"Six, each closed by a sign-off"}</dd>
        </div>
        <div>
          <dt>{"Hold points"}</dt>
          <dd>{"Six inspection stops before release"}</dd>
        </div>
        <div>
          <dt>{"Release"}</dt>
          <dd>{"100-point score, nothing below 90 leaves the workshop"}</dd>
        </div>
        <div>
          <dt>{"Changes"}</dt>
          <dd>{"Only with the designer's written approval"}</dd>
        </div>
      </dl>
    </section>
  );
}

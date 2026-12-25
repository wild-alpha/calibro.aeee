export default function HeroSection() {
  return (
    <header className={"page-hero wrap tw:px-(--m)"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Projects"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"Projects"}
        </h1>
        <p className={"answer"}>
          {
            "Eight bespoke furniture and FF&E projects delivered in Dubai, each engineered and produced by Calibro to the architect's or interior designer's drawings, and credited to them: six private residences and penthouses, a 2,185 m² private office and a hotel reception."
          }
        </p>
        <dl className={"facts three num tw:tabular-nums"}>
          <div>
            <dt>{"Residences and penthouses"}</dt>
            <dd>{"6"}</dd>
          </div>
          <div>
            <dt>{"Workplaces"}</dt>
            <dd>{"1"}</dd>
          </div>
          <div>
            <dt>{"Hospitality"}</dt>
            <dd>{"1"}</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}

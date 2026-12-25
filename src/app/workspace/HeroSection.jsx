export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Workspace"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"Calibro Workspace"}
        </h1>
        <p className={"answer"}>
          {
            "The client portal for Calibro projects. Register once, then upload drawings and documents, request a quotation, follow its status and book a call with the studio. Your files are visible only to you and the Calibro team."
          }
        </p>
        <div
          className={
            "side actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
          }
        >
          <a
            className={"btn"}
            href={"https://calibroworkspace.netlify.app/#/login"}
            rel={"noopener"}
          >
            {"Sign in"}
          </a>
          <a
            className={"link"}
            href={"https://calibroworkspace.netlify.app/#/signup"}
            rel={"noopener"}
          >
            {"Create an account"}
          </a>
        </div>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Documents"}</dt>
          <dd>
            {"Upload drawings, specifications and BOQs, up to 200 MB per file"}
          </dd>
        </div>
        <div>
          <dt>{"Quotations"}</dt>
          <dd>{"Request, track and review RFQs in one place"}</dd>
        </div>
        <div>
          <dt>{"Calls"}</dt>
          <dd>{"Book a call with the studio at a time that suits you"}</dd>
        </div>
        <div>
          <dt>{"Privacy"}</dt>
          <dd>{"Files are visible only to you and the Calibro team"}</dd>
        </div>
      </dl>
    </section>
  );
}

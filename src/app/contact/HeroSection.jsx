export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Contact"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"Send your drawings"}
        </h1>
        <p className={"answer"}>
          {
            "Drawings, a specification, a BOQ or an early sketch: send what you have. Calibro replies with questions first, then an approach and a timeline. For a quick question, WhatsApp or call the studio."
          }
        </p>
      </div>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Studio"}</dt>
          <dd>
            {"47 Street, Jebel Ali Industrial Area, Dubai, by appointment"}
          </dd>
        </div>
        <div>
          <dt>{"WhatsApp and phone"}</dt>
          <dd>
            <a className={"link"} href={"https://wa.me/971586045588"}>
              {"+971 58 604 5588"}
            </a>
          </dd>
        </div>
        <div>
          <dt>{"Email"}</dt>
          <dd>
            <a className={"link"} href={"mailto:info@calibro.ae"}>
              {"info@calibro.ae"}
            </a>
          </dd>
        </div>
        <div>
          <dt>{"Languages"}</dt>
          <dd>{"English and Arabic"}</dd>
        </div>
      </dl>
    </section>
  );
}

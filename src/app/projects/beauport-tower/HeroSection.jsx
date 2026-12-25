export default function HeroSection() {
  return (
    <header className={"phead wrap tw:px-(--m)"}>
      <nav aria-label={"Breadcrumb"}>
        <ol className={"crumbs"}>
          <li>
            <a href={"/"}>{"Home"}</a>
          </li>
          <li>
            <a href={"/projects"}>{"Projects"}</a>
          </li>
          <li aria-current={"page"}>{"Beauport Tower"}</li>
        </ol>
      </nav>
      <div className={"txt"}>
        <p className={"lbl"}>
          <b>{"( 01 )"}</b>
          {"Project · Dubai Marina"}
        </p>
        <h1 id={"h1"}>{"Beauport Tower, Dubai Marina"}</h1>
        <p className={"answer"}>
          {
            "A collection of bespoke furniture for a 202.4 m² residence at Beauport Tower, Dubai Marina, engineered and produced by Calibro to the design intent of M-Studio: a palette of veneers, natural stone, upholstery and metal details carried through the living spaces and the private rooms."
          }
        </p>
        <a className={"link"} href={"/contact"}>
          {"Start a project like this"}
        </a>
      </div>
      <figure className={"portrait"}>
        <div className={"ph"} style={{ maxWidth: "1080px" }}>
          <img
            src={"/img/beauport-living.webp"}
            srcSet={
              "/img/w400/beauport-living.webp 400w, /img/w800/beauport-living.webp 800w, /img/beauport-living.webp 1080w"
            }
            sizes={"(max-width: 760px) 100vw, 52vw"}
            width={"1080"}
            height={"1410"}
            fetchPriority={"high"}
            decoding={"async"}
            alt={
              "Living room of a Beauport Tower residence in Dubai Marina with bespoke furniture by Calibro"
            }
          />
        </div>
        <figcaption className={"sheet-cap"}>
          <div className={"a"}>
            {"Interior design by M-Studio, furniture by Calibro."}
          </div>
          <div className={"b"}>{"Photograph: Calibro"}</div>
        </figcaption>
      </figure>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Location"}</dt>
          <dd>{"Beauport Tower, Dubai Marina"}</dd>
        </div>
        <div>
          <dt>{"Interior design"}</dt>
          <dd>{"M-Studio"}</dd>
        </div>
        <div>
          <dt>{"Calibro scope"}</dt>
          <dd>{"Engineering and production of the bespoke furniture"}</dd>
        </div>
        <div>
          <dt>{"Area"}</dt>
          <dd>{"202.4 m²"}</dd>
        </div>
      </dl>
    </header>
  );
}

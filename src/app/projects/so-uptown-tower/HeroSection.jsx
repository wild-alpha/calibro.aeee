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
          <li aria-current={"page"}>{"SO/ Uptown Tower"}</li>
        </ol>
      </nav>
      <div className={"txt"}>
        <p className={"lbl"}>
          <b>{"( 01 )"}</b>
          {"Project · Uptown Dubai"}
        </p>
        <h1 id={"h1"}>{"SO/ Uptown Tower, Uptown Dubai"}</h1>
        <p className={"answer"}>
          {
            "A fully bespoke furniture package for the 314.6 m² secondary reception at SO/ Uptown Tower, Uptown Dubai, engineered and produced by Calibro with the project team: reception furniture and seating tailored to the layout, circulation and design intent of the arrival space, and built for the demands of a high-traffic hotel environment."
          }
        </p>
        <a className={"link"} href={"/contact"}>
          {"Start a project like this"}
        </a>
      </div>
      <figure className={"portrait"}>
        <div className={"ph"} style={{ maxWidth: "1080px" }}>
          <img
            src={"/img/souptown-reception.webp"}
            srcSet={
              "/img/w400/souptown-reception.webp 400w, /img/w800/souptown-reception.webp 800w, /img/souptown-reception.webp 1080w"
            }
            sizes={"(max-width: 760px) 100vw, 52vw"}
            width={"1080"}
            height={"1410"}
            fetchPriority={"high"}
            decoding={"async"}
            alt={
              "Secondary reception at SO/ Uptown Tower, Uptown Dubai, with bespoke sofas, armchairs and tables by Calibro"
            }
          />
        </div>
        <figcaption className={"sheet-cap"}>
          <div className={"a"}>
            {"Furniture by Calibro, with the project team."}
          </div>
          <div className={"b"}>{"Photograph: Calibro"}</div>
        </figcaption>
      </figure>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Location"}</dt>
          <dd>{"Uptown Tower, Uptown Dubai"}</dd>
        </div>
        <div>
          <dt>{"Design"}</dt>
          <dd>{"Project team"}</dd>
        </div>
        <div>
          <dt>{"Calibro scope"}</dt>
          <dd>
            {"Engineering and production of the bespoke furniture package"}
          </dd>
        </div>
        <div>
          <dt>{"Area"}</dt>
          <dd>{"314.6 m²"}</dd>
        </div>
      </dl>
    </header>
  );
}

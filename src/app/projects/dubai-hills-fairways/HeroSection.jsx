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
          <li aria-current={"page"}>{"Dubai Hills Fairways"}</li>
        </ol>
      </nav>
      <div className={"txt"}>
        <p className={"lbl"}>
          <b>{"( 01 )"}</b>
          {"Project · Dubai Hills Estate"}
        </p>
        <h1 id={"h1"}>{"Dubai Hills Fairways, Dubai Hills Estate"}</h1>
        <p className={"answer"}>
          {
            "A bespoke furniture package for a 1,502 m² villa at Fairways, Dubai Hills Estate, engineered and produced by Calibro to the design intent of Jadex Studio: seating for a double-height living room with a marble feature wall, dining furniture, and the beds, headboards and casegoods of the bedrooms, each piece drawn for the house rather than chosen from a collection."
          }
        </p>
        <a className={"link"} href={"/contact"}>
          {"Start a project like this"}
        </a>
      </div>
      <figure className={"portrait"}>
        <div className={"ph"} style={{ maxWidth: "1080px" }}>
          <img
            src={"/img/dubaihills-living.webp"}
            srcSet={
              "/img/w400/dubaihills-living.webp 400w, /img/w800/dubaihills-living.webp 800w, /img/dubaihills-living.webp 1080w"
            }
            sizes={"(max-width: 760px) 100vw, 52vw"}
            width={"1080"}
            height={"1406"}
            fetchPriority={"high"}
            decoding={"async"}
            alt={
              "Double-height living room of a villa at Dubai Hills Fairways with bespoke sofas and a marble feature wall, furniture by Calibro"
            }
          />
        </div>
        <figcaption className={"sheet-cap"}>
          <div className={"a"}>
            {"Interior design by Jadex Studio, furniture by Calibro."}
          </div>
          <div className={"b"}>{"Photograph: Calibro"}</div>
        </figcaption>
      </figure>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Location"}</dt>
          <dd>{"Fairways, Dubai Hills Estate, Dubai"}</dd>
        </div>
        <div>
          <dt>{"Interior design"}</dt>
          <dd>{"Jadex Studio"}</dd>
        </div>
        <div>
          <dt>{"Calibro scope"}</dt>
          <dd>
            {"Engineering and production of the bespoke furniture package"}
          </dd>
        </div>
        <div>
          <dt>{"Area"}</dt>
          <dd>{"1,502 m²"}</dd>
        </div>
      </dl>
    </header>
  );
}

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
          <li aria-current={"page"}>{"Private Office, Vision Tower"}</li>
        </ol>
      </nav>
      <div className={"txt"}>
        <p className={"lbl"}>
          <b>{"( 01 )"}</b>
          {"Project · Business Bay"}
        </p>
        <h1 id={"h1"}>{"Private Office, Vision Tower, Business Bay"}</h1>
        <p className={"answer"}>
          {
            "A bespoke furniture package for a 2,185 m² private office at Vision Tower, Business Bay, engineered and produced by Calibro to the design intent of BH Architects: executive workstations, meeting tables, lounge seating and integrated storage, unified in one material palette and built for daily use."
          }
        </p>
        <a className={"link"} href={"/contact"}>
          {"Start a project like this"}
        </a>
      </div>
      <figure>
        <div className={"ph"} style={{ maxWidth: "1874px" }}>
          <img
            src={"/img/office-vision.webp"}
            srcSet={
              "/img/w400/office-vision.webp 400w, /img/w800/office-vision.webp 800w, /img/w1400/office-vision.webp 1400w, /img/office-vision.webp 1874w"
            }
            sizes={"(max-width: 760px) 100vw, 82vw"}
            width={"1874"}
            height={"1312"}
            fetchPriority={"high"}
            decoding={"async"}
            alt={
              "Executive lounge in a private office at Vision Tower, Business Bay, with a bespoke curved sofa and tub chairs by Calibro"
            }
          />
        </div>
        <figcaption className={"sheet-cap"}>
          <div className={"a"}>
            {"Interior design by BH Architects, furniture by Calibro."}
          </div>
          <div className={"b"}>{"Photograph: Calibro"}</div>
        </figcaption>
      </figure>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Location"}</dt>
          <dd>{"Vision Tower, Business Bay, Dubai"}</dd>
        </div>
        <div>
          <dt>{"Interior design"}</dt>
          <dd>{"BH Architects"}</dd>
        </div>
        <div>
          <dt>{"Calibro scope"}</dt>
          <dd>
            {
              "Engineering and production of the bespoke office furniture package"
            }
          </dd>
        </div>
        <div>
          <dt>{"Area"}</dt>
          <dd>{"2,185 m²"}</dd>
        </div>
      </dl>
    </header>
  );
}

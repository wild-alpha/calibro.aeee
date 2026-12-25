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
          <li aria-current={"page"}>{"Il Primo Penthouse"}</li>
        </ol>
      </nav>
      <div className={"txt"}>
        <p className={"lbl"}>
          <b>{"( 01 )"}</b>
          {"Project · Downtown Dubai"}
        </p>
        <h1 id={"h1"}>{"Il Primo Penthouse, Downtown Dubai"}</h1>
        <p className={"answer"}>
          {
            "A complete bespoke furniture package for a 492 m² penthouse at Il Primo Tower, Downtown Dubai, engineered and produced by Calibro to the design intent of WEDO Interiors: modular sofas and lounge chairs for the living room, the dining table and chairs, and the upholstered beds and headboards of the private suites."
          }
        </p>
        <a className={"link"} href={"/contact"}>
          {"Start a project like this"}
        </a>
      </div>
      <figure>
        <div className={"ph"} style={{ maxWidth: "2560px" }}>
          <img
            src={"/img/ilprimo-living-2560.webp"}
            srcSet={
              "/img/w400/ilprimo-living-2560.webp 400w, /img/w800/ilprimo-living-2560.webp 800w, /img/w1400/ilprimo-living-2560.webp 1400w, /img/ilprimo-living-2560.webp 2560w"
            }
            sizes={"(max-width: 760px) 100vw, 82vw"}
            width={"2560"}
            height={"1706"}
            fetchPriority={"high"}
            decoding={"async"}
            alt={
              "Living room of the Il Primo penthouse with bespoke modular sofas, lounge chairs and a glass coffee table by Calibro, the Downtown Dubai skyline behind floor-to-ceiling glass"
            }
          />
        </div>
        <figcaption className={"sheet-cap"}>
          <div className={"a"}>
            {
              "Living room. Modular sofas, lounge chairs and coffee table by Calibro."
            }
          </div>
          <div className={"b"}>{"Photograph: Calibro"}</div>
        </figcaption>
      </figure>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Location"}</dt>
          <dd>{"Il Primo Tower, Downtown Dubai"}</dd>
        </div>
        <div>
          <dt>{"Interior design"}</dt>
          <dd>{"WEDO Interiors"}</dd>
        </div>
        <div>
          <dt>{"Calibro scope"}</dt>
          <dd>{"Engineering and production of the bespoke furniture"}</dd>
        </div>
        <div>
          <dt>{"Area"}</dt>
          <dd>{"492 m²"}</dd>
        </div>
      </dl>
    </header>
  );
}

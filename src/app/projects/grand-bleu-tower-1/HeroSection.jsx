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
          <li aria-current={"page"}>{"Grand Bleu Tower 1"}</li>
        </ol>
      </nav>
      <div className={"txt"}>
        <p className={"lbl"}>
          <b>{"( 01 )"}</b>
          {"Project · Emaar Beachfront"}
        </p>
        <h1 id={"h1"}>{"Grand Bleu Tower 1, Emaar Beachfront"}</h1>
        <p className={"answer"}>
          {
            "Bespoke furniture and fixed joinery for a 195 m² residence at Grand Bleu Tower 1, Emaar Beachfront, engineered and produced by Calibro to the design intent of WEDO Interiors: the living room sofa and shelving, a marble-clad media wall, the dining furniture, and the vanity and wardrobe joinery of the suites."
          }
        </p>
        <a className={"link"} href={"/contact"}>
          {"Start a project like this"}
        </a>
      </div>
      <figure>
        <div className={"ph"} style={{ maxWidth: "2560px" }}>
          <img
            src={"/img/grandbleu-living-2560.webp"}
            srcSet={
              "/img/w400/grandbleu-living-2560.webp 400w, /img/w800/grandbleu-living-2560.webp 800w, /img/w1400/grandbleu-living-2560.webp 1400w, /img/grandbleu-living-2560.webp 2560w"
            }
            sizes={"(max-width: 760px) 100vw, 82vw"}
            width={"2560"}
            height={"1706"}
            fetchPriority={"high"}
            decoding={"async"}
            alt={
              "Living room of a Grand Bleu Tower 1 residence with a bespoke white sofa, marble-clad media wall, shelving joinery and a brass ring pendant, made by Calibro"
            }
          />
        </div>
        <figcaption className={"sheet-cap"}>
          <div className={"a"}>
            {"Interior design by WEDO Interiors, furniture by Calibro."}
          </div>
          <div className={"b"}>{"Photograph: Calibro"}</div>
        </figcaption>
      </figure>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Location"}</dt>
          <dd>{"Emaar Beachfront, Dubai"}</dd>
        </div>
        <div>
          <dt>{"Interior design"}</dt>
          <dd>{"WEDO Interiors"}</dd>
        </div>
        <div>
          <dt>{"Calibro scope"}</dt>
          <dd>
            {"Engineering and production of the bespoke furniture and joinery"}
          </dd>
        </div>
        <div>
          <dt>{"Area"}</dt>
          <dd>{"195 m²"}</dd>
        </div>
      </dl>
    </header>
  );
}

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
          <li aria-current={"page"}>{"Study House"}</li>
        </ol>
      </nav>
      <div className={"txt"}>
        <p className={"lbl"}>
          <b>{"( 01 )"}</b>
          {"Project · Al Khawaneej"}
        </p>
        <h1 id={"h1"}>{"Study House, Al Khawaneej"}</h1>
        <p className={"answer"}>
          {
            "A private cinema room at Study House, a 203.9 m² project at Wadi Al Amardi, Al Khawaneej, furnished with bespoke reclining sofas engineered and produced by Calibro to the design intent of ISTO Architecture: two tiers of reclining seating for long viewing sessions."
          }
        </p>
        <a className={"link"} href={"/contact"}>
          {"Start a project like this"}
        </a>
      </div>
      <figure>
        <div className={"ph"} style={{ maxWidth: "2560px" }}>
          <img
            src={"/img/studyhouse-cinema-2560.webp"}
            srcSet={
              "/img/w400/studyhouse-cinema-2560.webp 400w, /img/w800/studyhouse-cinema-2560.webp 800w, /img/w1400/studyhouse-cinema-2560.webp 1400w, /img/studyhouse-cinema-2560.webp 2560w"
            }
            sizes={"(max-width: 760px) 100vw, 82vw"}
            width={"2560"}
            height={"1706"}
            fetchPriority={"high"}
            decoding={"async"}
            alt={
              "Private cinema at Study House, Al Khawaneej, with two tiers of bespoke reclining sofas by Calibro"
            }
          />
        </div>
        <figcaption className={"sheet-cap"}>
          <div className={"a"}>
            {"Interior design by ISTO Architecture, furniture by Calibro."}
          </div>
          <div className={"b"}>{"Photograph: Calibro"}</div>
        </figcaption>
      </figure>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Location"}</dt>
          <dd>{"Wadi Al Amardi, Al Khawaneej, Dubai"}</dd>
        </div>
        <div>
          <dt>{"Interior design"}</dt>
          <dd>{"ISTO Architecture"}</dd>
        </div>
        <div>
          <dt>{"Calibro scope"}</dt>
          <dd>{"Engineering and production of the bespoke cinema seating"}</dd>
        </div>
        <div>
          <dt>{"Area"}</dt>
          <dd>{"203.9 m²"}</dd>
        </div>
      </dl>
    </header>
  );
}

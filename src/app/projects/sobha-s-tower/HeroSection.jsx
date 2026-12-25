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
          <li aria-current={"page"}>{"Sobha – The S Tower"}</li>
        </ol>
      </nav>
      <div className={"txt"}>
        <p className={"lbl"}>
          <b>{"( 01 )"}</b>
          {"Project · Dubai"}
        </p>
        <h1 id={"h1"}>{"Sobha – The S Tower, Dubai"}</h1>
        <p className={"answer"}>
          {
            "A complete bespoke furniture collection for a 624 m² penthouse at Sobha – The S Tower, Dubai, engineered and produced by Calibro to the design intent of FF+D Architects: sculptural lounge seating around a bronze-clad fireplace wall, and the furniture of the living, dining and private rooms, each piece made to the scale of the penthouse."
          }
        </p>
        <a className={"link"} href={"/contact"}>
          {"Start a project like this"}
        </a>
      </div>
      <figure className={"portrait"}>
        <div className={"ph"} style={{ maxWidth: "1080px" }}>
          <img
            src={"/img/sobha-lounge.webp"}
            srcSet={
              "/img/w400/sobha-lounge.webp 400w, /img/w800/sobha-lounge.webp 800w, /img/sobha-lounge.webp 1080w"
            }
            sizes={"(max-width: 760px) 100vw, 52vw"}
            width={"1080"}
            height={"1440"}
            fetchPriority={"high"}
            decoding={"async"}
            alt={
              "Lounge corner of the Sobha – The S Tower penthouse with bespoke sculptural armchairs and a bronze-clad fireplace wall, furniture by Calibro"
            }
          />
        </div>
        <figcaption className={"sheet-cap"}>
          <div className={"a"}>
            {"Interior design by FF+D Architects, furniture by Calibro."}
          </div>
          <div className={"b"}>{"Photograph: Calibro"}</div>
        </figcaption>
      </figure>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Location"}</dt>
          <dd>{"Sobha – The S Tower, Dubai"}</dd>
        </div>
        <div>
          <dt>{"Interior design"}</dt>
          <dd>{"FF+D Architects"}</dd>
        </div>
        <div>
          <dt>{"Calibro scope"}</dt>
          <dd>
            {"Engineering and production of the bespoke furniture collection"}
          </dd>
        </div>
        <div>
          <dt>{"Area"}</dt>
          <dd>{"624 m²"}</dd>
        </div>
      </dl>
    </header>
  );
}

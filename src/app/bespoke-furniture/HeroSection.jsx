export default function HeroSection() {
  return (
    <section className={"phead wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <nav aria-label={"Breadcrumb"}>
        <ol className={"crumbs"}>
          <li>
            <a href={"/"}>{"Home"}</a>
          </li>
          <li aria-current={"page"}>{"Bespoke furniture"}</li>
        </ol>
      </nav>
      <div className={"txt"}>
        <p className={"lbl"}>
          <b>{"( 01 )"}</b>
          {"Capability"}
        </p>
        <h1 id={"h1"}>
          {"Bespoke and custom furniture made to your drawings, in Dubai"}
        </h1>
        <p className={"answer"}>
          {
            "Calibro makes bespoke and custom furniture for architects, interior designers and their clients in Dubai and the UAE: sofas and seating, dining and coffee tables, beds and headboards, consoles and casegoods. Each piece is detailed in a shop drawing, sampled in your specified finishes and, for critical items, prototyped, then produced in an audited UAE partner workshop and installed by Calibro."
          }
        </p>
        <div
          className={
            "actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
          }
        >
          <a className={"link"} href={"/contact"}>
            {"Send your drawings"}
          </a>
          <a className={"link"} href={"/projects"}>
            {"See the projects"}
          </a>
        </div>
      </div>
      <figure>
        <div className={"ph"} style={{ maxWidth: "2400px" }}>
          <img
            src={"/img/ilprimo-living.webp"}
            srcSet={
              "/img/w400/ilprimo-living.webp 400w, /img/w800/ilprimo-living.webp 800w, /img/w1400/ilprimo-living.webp 1400w, /img/ilprimo-living.webp 2400w"
            }
            sizes={"(max-width: 760px) 100vw, 82vw"}
            width={"2400"}
            height={"1600"}
            fetchPriority={"high"}
            decoding={"async"}
            alt={
              "Bespoke modular sofas and lounge chairs in the Il Primo penthouse living room, made by Calibro to WEDO Interiors' design"
            }
          />
        </div>
        <figcaption className={"sheet-cap"}>
          <div className={"a"}>
            {
              "Il Primo Penthouse. Interior design WEDO Interiors, seating by Calibro."
            }
          </div>
          <div className={"b"}>{"Photograph: Calibro"}</div>
        </figcaption>
      </figure>
      <dl className={"facts num tw:tabular-nums"}>
        <div>
          <dt>{"Made to"}</dt>
          <dd>{"Your drawings and finishes schedule"}</dd>
        </div>
        <div>
          <dt>{"Signed off"}</dt>
          <dd>{"Shop drawings, samples, prototypes"}</dd>
        </div>
        <div>
          <dt>{"Produced in"}</dt>
          <dd>{"Audited UAE partner workshops"}</dd>
        </div>
        <div>
          <dt>{"Delivered"}</dt>
          <dd>{"Installed on site by Calibro"}</dd>
        </div>
      </dl>
    </section>
  );
}

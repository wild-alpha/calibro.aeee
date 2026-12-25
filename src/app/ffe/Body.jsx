export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"inc-h"}
      >
        <div className={"full"}>
          <div className={"head-row"}>
            <div className={"s2"}>
              <span className={"lbl"}>
                <b>{"( 01 )"}</b>
              </span>
              <h2 className={"title"} id={"inc-h"}>
                {"What an FF&E package includes"}
              </h2>
            </div>
            <div className={"s1 soft tw:text-(color:--fg-2)"}>
              {
                "Furniture, fixtures and equipment. OS&E only when the project agrees it."
              }
            </div>
          </div>
        </div>
        <div className={"blk"} style={{ marginTop: "var(--blk)" }}>
          <figure className={"s1"}>
            <div className={"ph"} style={{ maxWidth: "1500px" }}>
              <img
                src={"/img/bedside-headboard.webp"}
                srcSet={
                  "/img/w400/bedside-headboard.webp 400w, /img/w800/bedside-headboard.webp 800w, /img/bedside-headboard.webp 1500w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"1500"}
                height={"2000"}
                loading={"eager"}
                fetchPriority={"high"}
                decoding={"async"}
                alt={
                  "Il Primo penthouse bedroom: round lacquered bedside table with a drawer on a bronze base beside an upholstered channelled headboard, with a wall reading light, switch plates and a glass pendant"
                }
              />
            </div>
            <figcaption className={"sheet-cap"}>
              <div className={"a"}>
                {
                  "A bedroom of the Il Primo penthouse in one frame: headboard, bedside table, reading light and pendant."
                }
              </div>
              <div className={"b"}>
                <a href={"/projects/il-primo-penthouse"}>
                  {"Il Primo Penthouse"}
                </a>
                {" · Interior design WEDO Interiors"}
              </div>
            </figcaption>
          </figure>
          <div className={"txt s2"}>
            <dl className={"facts"}>
              <div>
                <dt>{"Made to drawing"}</dt>
                <dd>
                  {
                    "Sofas, seating, tables, beds, casegoods and feature pieces from the designer's drawings: "
                  }
                  <a className={"link"} href={"/bespoke-furniture"}>
                    {"bespoke furniture"}
                  </a>
                  {"."}
                </dd>
              </div>
              <div>
                <dt>{"Fixed joinery"}</dt>
                <dd>
                  {
                    "Wardrobes, panelling, vanities, media walls and reception desks where the package includes them: "
                  }
                  <a className={"link"} href={"/joinery"}>
                    {"joinery"}
                  </a>
                  {"."}
                </dd>
              </div>
              <div>
                <dt>{"Procured items"}</dt>
                <dd>
                  {
                    "Specified furniture, lighting, rugs, mirrors and accessories, sourced as named and checked on arrival."
                  }
                </dd>
              </div>
              <div>
                <dt>{"Delivery and installation"}</dt>
                <dd>
                  {
                    "Consolidated, delivered, installed and handed over as one scope: "
                  }
                  <a className={"link"} href={"/delivery-installation"}>
                    {"installation and aftercare"}
                  </a>
                  {"."}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <section className={"dark sec tw:py-(--sec)"} aria-labelledby={"proc-h"}>
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 02 )"}</b>
                </span>
                <h2 className={"title"} id={"proc-h"}>
                  {"How procurement works"}
                </h2>
              </div>
              <div className={"s1 soft tw:text-(color:--fg-2)"}>
                {
                  "The specification is the reference. Nothing is swapped without approval."
                }
              </div>
            </div>
          </div>
          <div className={"track"} style={{ borderTopColor: "var(--rule)" }}>
            <ol className={"steps four"}>
              <li>
                <span className={"idx"}>{"01"}</span>
                <h3>{"Specification review"}</h3>
                <p>
                  {
                    "Every line of the schedule is checked for availability, lead time, budget and compliance before anything is ordered."
                  }
                </p>
              </li>
              <li>
                <span className={"idx"}>{"02"}</span>
                <h3>{"Alternatives, approved"}</h3>
                <p>
                  {
                    "Where an item is unavailable or outside budget, an alternative is proposed with samples or data sheets for the designer's written approval."
                  }
                </p>
              </li>
              <li>
                <span className={"idx"}>{"03"}</span>
                <h3>{"Consolidation and inspection"}</h3>
                <p>
                  {
                    "Procured items are received, inspected against the specification and held with the bespoke pieces until the site is ready."
                  }
                </p>
              </li>
              <li>
                <span className={"idx"}>{"04"}</span>
                <h3>{"Delivery and installation"}</h3>
                <p>
                  {
                    "One programme, one installation team, one snag list, one handover."
                  }
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"hosp-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"hosp-h"} data-idx={"( 03 )"}>
            {"Hospitality and commercial"}
          </h2>
          <div className={"bodycol prose"}>
            <p className={"answer"} style={{ marginBottom: "1.2em" }}>
              {
                "Receptions, lobbies, lounges and workplaces are furnished for daily use: contract-grade construction, fire-rated foams and fabrics where the project specifies them, and mock-up pieces approved before rollout. Calibro's hospitality references to date are receptions and lobbies; guestroom programmes are quoted project by project."
              }
            </p>
            <ul>
              <li>
                {
                  "SO/ Uptown Tower: the secondary reception, a bespoke furniture package in a high-traffic hotel environment"
                }
              </li>
              <li>
                {
                  "Private Office, Vision Tower: a 2,185 m² workplace with executive, meeting and collaborative furniture under one package"
                }
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className={"walnut sec tw:py-(--sec)"} aria-labelledby={"pj-h"}>
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 04 )"}</b>
                </span>
                <h2 className={"title"} id={"pj-h"}>
                  {"FF&E projects"}
                </h2>
              </div>
              <div className={"s1 soft tw:text-(color:--fg-2)"}>
                <a className={"link"} href={"/projects"}>
                  {"All projects"}
                </a>
              </div>
            </div>
          </div>
          <div className={"trio"} style={{ marginTop: "0" }}>
            <a href={"/projects/so-uptown-tower"}>
              <div className={"ph"}>
                <img
                  src={"/img/souptown-reception.webp"}
                  srcSet={
                    "/img/w400/souptown-reception.webp 400w, /img/w800/souptown-reception.webp 800w, /img/souptown-reception.webp 1080w"
                  }
                  sizes={
                    "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                  }
                  width={"1080"}
                  height={"1410"}
                  loading={"lazy"}
                  decoding={"async"}
                  alt={
                    "Secondary reception at SO/ Uptown Tower with bespoke sofas, armchairs and tables by Calibro"
                  }
                />
              </div>
              <div className={"meta num tw:tabular-nums"}>
                <h3>{"SO/ Uptown Tower"}</h3>
                <span className={"loc"}>{"Hotel reception · 314.6 m²"}</span>
                <span className={"credit"}>{"Furniture package: Calibro"}</span>
              </div>
            </a>
            <a href={"/projects/private-office-vision-tower"}>
              <div className={"ph"}>
                <img
                  src={"/img/office-a10.webp"}
                  srcSet={
                    "/img/w400/office-a10.webp 400w, /img/w800/office-a10.webp 800w, /img/office-a10.webp 1080w"
                  }
                  sizes={
                    "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                  }
                  width={"1080"}
                  height={"1416"}
                  loading={"lazy"}
                  decoding={"async"}
                  alt={
                    "Meeting table with tan leather chairs by the window in the private office at Vision Tower, furniture package by Calibro"
                  }
                />
              </div>
              <div className={"meta num tw:tabular-nums"}>
                <h3>{"Private Office, Vision Tower"}</h3>
                <span className={"loc"}>{"Workplace · 2,185 m²"}</span>
                <span className={"credit"}>
                  {"Interior design: BH Architects"}
                </span>
              </div>
            </a>
            <a href={"/projects/sobha-s-tower"}>
              <div className={"ph"}>
                <img
                  src={"/img/sobha-lounge.webp"}
                  srcSet={
                    "/img/w400/sobha-lounge.webp 400w, /img/w800/sobha-lounge.webp 800w, /img/sobha-lounge.webp 1080w"
                  }
                  sizes={
                    "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                  }
                  width={"1080"}
                  height={"1440"}
                  loading={"lazy"}
                  decoding={"async"}
                  alt={
                    "Lounge corner of the Sobha – The S Tower penthouse with bespoke sculptural armchairs by Calibro"
                  }
                />
              </div>
              <div className={"meta num tw:tabular-nums"}>
                <h3>{"Sobha – The S Tower"}</h3>
                <span className={"loc"}>{"Penthouse · 624 m²"}</span>
                <span className={"credit"}>
                  {"Interior design: FF+D Architects"}
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"faq-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"faq-h"} data-idx={"( 05 )"}>
            {"Questions about FF&E"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>
                {"What is the difference between FF&E and OS&E?"}
              </summary>
              <p>
                {
                  "FF&E is furniture, fixtures and equipment: the loose furniture, fixed joinery, lighting, artwork and accessories that furnish a space. OS&E is operating supplies and equipment: the linen, tableware, housekeeping and back-of-house items a hotel runs on. Calibro supplies FF&E; OS&E is included only when a project agrees it."
                }
              </p>
            </details>
            <details>
              <summary>{"Who holds the contract for an FF&E package?"}</summary>
              <p>
                {
                  "Calibro. Bespoke pieces and procured items sit under one contract and one programme, so there is one point of responsibility for specification, delivery, installation and snagging."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Can you procure items from the designer's specification?"}
              </summary>
              <p>
                {
                  "Yes. Specified items are sourced as named. Where a specified item is unavailable or outside budget, an alternative is proposed with samples or data sheets for the designer's written approval."
                }
              </p>
            </details>
            <details>
              <summary>{"Do you supply hotel FF&E?"}</summary>
              <p>
                {
                  "Yes, for public areas and receptions, with contract-grade construction, fire-rated foams and fabrics where the project specifies them, and mock-up pieces for approval before rollout. Calibro's hospitality references to date are receptions and lobbies; guestroom programmes are quoted project by project."
                }
              </p>
            </details>
          </div>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {"Related: "}
            <a className={"link"} href={"/value-engineering"}>
              {"Value engineering"}
            </a>
            {" · "}
            <a className={"link"} href={"/delivery-installation"}>
              {"Installation & aftercare"}
            </a>
          </span>
          <a className={"link"} href={"/process"}>
            {"How we work"}
          </a>
        </div>
      </section>
    </>
  );
}

export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"types-h"}
      >
        <div className={"full"}>
          <div className={"head-row"}>
            <div className={"s2"}>
              <span className={"lbl"}>
                <b>{"( 01 )"}</b>
              </span>
              <h2 className={"title"} id={"types-h"}>
                {"Joinery we deliver"}
              </h2>
            </div>
            <div className={"s1 soft tw:text-(color:--fg-2)"}>
              {
                "Fixed pieces that belong to the architecture, made to meet it exactly."
              }
            </div>
          </div>
        </div>
        <div className={"cards"}>
          <a className={"card"} href={"/projects/grand-bleu-tower-1"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-joinery.webp"}
                srcSet={
                  "/img/w400/grandbleu-joinery.webp 400w, /img/w800/grandbleu-joinery.webp 800w, /img/grandbleu-joinery.webp 1400w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"1400"}
                height={"1866"}
                loading={"eager"}
                fetchPriority={"high"}
                decoding={"async"}
                alt={
                  "Bespoke curved vanity unit and glazed wardrobe joinery in a Grand Bleu Tower 1 residence, made by Calibro"
                }
              />
            </div>
            <div className={"meta"}>
              <h3>{"Wardrobes, dressing rooms and vanities"}</h3>{" "}
              <span className={"loc"}>
                {"Grand Bleu Tower 1 · WEDO Interiors"}
              </span>{" "}
              <span className={"credit"}>
                {
                  "Fitted wardrobes and walk-in dressing rooms with internal fittings, lighting and glazed doors; vanities with stone tops, integrated basins and mirrored cabinets, detailed to the bathroom's services."
                }
              </span>
            </div>
          </a>
          <a className={"card"} href={"/projects/il-primo-penthouse"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a03.webp"}
                srcSet={
                  "/img/w400/ilprimo-a03.webp 400w, /img/w800/ilprimo-a03.webp 800w, /img/w1400/ilprimo-a03.webp 1400w, /img/ilprimo-a03.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"eager"}
                decoding={"async"}
                alt={
                  "Living room of the Il Primo penthouse: timber shelving with mirrored niches, a leather-panelled media wall and a white modular sofa, joinery by Calibro"
                }
              />
            </div>
            <div className={"meta"}>
              <h3>{"Media walls, shelving and panelling"}</h3>{" "}
              <span className={"loc"}>
                {"Il Primo Penthouse · WEDO Interiors"}
              </span>{" "}
              <span className={"credit"}>
                {
                  "Wall and ceiling panelling in veneer, lacquer and stone; media walls with concealed services; shelving and display units set into the architecture with shadow gaps and integrated light."
                }
              </span>
            </div>
          </a>
          <a className={"card"} href={"/projects/so-uptown-tower"}>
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
                loading={"eager"}
                decoding={"async"}
                alt={
                  "Secondary reception at SO/ Uptown Tower with bespoke sofas, armchairs and tables made by Calibro"
                }
              />
            </div>
            <div className={"meta"}>
              <h3>{"Reception desks and feature counters"}</h3>{" "}
              <span className={"loc"}>
                {"SO/ Uptown Tower · with the project team"}
              </span>{" "}
              <span className={"credit"}>
                {
                  "Reception desks, bars and feature counters for hotels, offices and residential lobbies, engineered for daily use, cable management and accessible counters, and finished as the architect drew them."
                }
              </span>
            </div>
          </a>
          <a className={"card"} href={"/projects/dubai-hills-fairways"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-bedroom.webp"}
                srcSet={
                  "/img/w400/dubaihills-bedroom.webp 400w, /img/w800/dubaihills-bedroom.webp 800w, /img/dubaihills-bedroom.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"1080"}
                height={"1414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom of a villa at Dubai Hills Fairways with bespoke headboard joinery and furniture by Calibro"
                }
              />
            </div>
            <div className={"meta"}>
              <h3>{"Bedroom and headboard joinery"}</h3>{" "}
              <span className={"loc"}>
                {"Dubai Hills Fairways · Jadex Studio"}
              </span>{" "}
              <span className={"credit"}>
                {
                  "Full-wall headboards with integrated bedside units, upholstered panels, concealed lighting and storage, made to the room's dimensions."
                }
              </span>
            </div>
          </a>
        </div>
      </section>
      <section
        className={"dark sec tw:py-(--sec)"}
        aria-labelledby={"survey-h"}
      >
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 02 )"}</b>
                </span>
                <h2 className={"title"} id={"survey-h"}>
                  {"Survey, shop drawings, finishes"}
                </h2>
              </div>
              <div className={"s1 soft tw:text-(color:--fg-2)"}>
                {"Fixed joinery is only as good as its survey."}
              </div>
            </div>
          </div>
          <div className={"blk"} style={{ marginTop: "var(--blk)" }}>
            <figure className={"s1"}>
              <div className={"ph"} style={{ maxWidth: "1500px" }}>
                <img
                  src={"/img/bedroom-panelling-mirror.webp"}
                  srcSet={
                    "/img/w400/bedroom-panelling-mirror.webp 400w, /img/w800/bedroom-panelling-mirror.webp 800w, /img/bedroom-panelling-mirror.webp 1500w"
                  }
                  sizes={
                    "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                  }
                  width={"1500"}
                  height={"2000"}
                  loading={"lazy"}
                  decoding={"async"}
                  alt={
                    "Bedroom of the Il Primo penthouse with an upholstered, sculpted headboard wall, a mirror-faced angled partition, a round bedside table and a wall reading light"
                  }
                />
              </div>
              <figcaption className={"sheet-cap"}>
                <div className={"a"}>
                  {
                    "Upholstered wall panelling, a mirror-faced partition and a headboard wall in a bedroom of the Il Primo penthouse, Downtown Dubai."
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
                  <dt>{"Survey"}</dt>
                  <dd>
                    {
                      "Walls, floors, ceilings and services are measured as built. Where the site is not ready, the shop drawings carry the tolerances and the survey follows before production."
                    }
                  </dd>
                </div>
                <div>
                  <dt>{"Shop drawings"}</dt>
                  <dd>
                    {
                      "Construction, substrates, hardware, lighting and services, every dimension against the survey, returned for the designer's approval before anything is cut."
                    }
                  </dd>
                </div>
                <div>
                  <dt>{"Finishes"}</dt>
                  <dd>
                    {
                      "Natural and reconstituted veneers, stains, oils and lacquers, laminates, stone tops, metal trims and integrated lighting, each sampled and approved."
                    }
                  </dd>
                </div>
                <div>
                  <dt>{"Installation"}</dt>
                  <dd>
                    {
                      "Fitted and scribed on site by Calibro's team to the contractor's programme, with the snag list closed at handover."
                    }
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"contractors-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"contractors-h"} data-idx={"( 03 )"}>
            {"For fit-out contractors"}
          </h2>
          <div className={"bodycol prose"}>
            <p className={"answer"} style={{ marginBottom: "1.2em" }}>
              {
                "One package for fixed joinery and loose furniture, under one contract and one programme. Shop drawings are submitted for the designer's approval, hold points are agreed with your site team, and the installation is sequenced with your trades."
              }
            </p>
            <ul>
              <li>
                {
                  "Itemised pricing against your BOQ, with alternatives marked where "
                }
                <a className={"link"} href={"/value-engineering"}>
                  {"value engineering"}
                </a>
                {" is possible"}
              </li>
              <li>
                {"Shop drawings, samples and inspection reports as submittals"}
              </li>
              <li>
                {"Delivery windows and installation you can programme around"}
              </li>
              <li>
                {"One point of responsibility at snagging and after handover"}
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"faq-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"faq-h"} data-idx={"( 04 )"}>
            {"Questions about joinery"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>
                {"Do you survey the site before making joinery?"}
              </summary>
              <p>
                {
                  "Yes. Fixed joinery is detailed against a site survey, not the architectural drawing alone, so wardrobes, panelling and vanities meet the walls, floors and services as built. Where the site is not ready, the shop drawings carry the tolerances and the survey follows before production."
                }
              </p>
            </details>
            <details>
              <summary>
                {
                  "Can you work as a joinery subcontractor to a fit-out contractor?"
                }
              </summary>
              <p>
                {
                  "Yes. Calibro supplies and installs joinery and loose furniture as one package under the contractor's programme, with shop drawings submitted for the designer's approval and hold points agreed with the contractor."
                }
              </p>
            </details>
            <details>
              <summary>{"Which finishes can be specified?"}</summary>
              <p>
                {
                  "Natural and reconstituted veneers, stains, oils and lacquers, laminates, stone tops, metal trims and integrated lighting. Each finish is sampled in the specified reference and approved before production."
                }
              </p>
            </details>
            <details>
              <summary>{"Where is the joinery made?"}</summary>
              <p>
                {
                  "In audited partner workshops in the UAE, chosen for the project. Calibro details, supervises, inspects at hold points and installs; it does not own a factory."
                }
              </p>
            </details>
          </div>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {"Related: "}
            <a className={"link"} href={"/bespoke-furniture"}>
              {"Bespoke furniture"}
            </a>
            {" · "}
            <a className={"link"} href={"/ffe"}>
              {"Contract FF&E"}
            </a>
            {" · "}
            <a className={"link"} href={"/production"}>
              {"Production"}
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

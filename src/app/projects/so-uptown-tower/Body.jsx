export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"brief-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"brief-h"} data-idx={"( 02 )"}>
            {"The brief"}
          </h2>
          <div className={"bodycol prose"}>
            <p className={"answer strong"}>
              {
                "The secondary reception was conceived as an extension of the tower's contemporary identity: every piece of furniture contributing to the arrival experience, integrated with the interior architecture, and able to take constant use."
              }
            </p>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"scope-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"scope-h"} data-idx={"( 03 )"}>
            {"Calibro's scope"}
          </h2>
          <div className={"bodycol prose"}>
            <p>
              {
                "Calibro engineered and produced the package. The design is the project team's; the shop drawings, samples, production in audited UAE partner workshops, quality control, delivery and installation are Calibro's."
              }
            </p>
            <ul>
              <li>
                {
                  "Reception furniture tailored to the layout and circulation of the space"
                }
              </li>
              <li>{"Seating and tables for the arrival area"}</li>
              <li>
                {
                  "Contract-grade construction and finishes for a high-traffic hotel environment"
                }
              </li>
              <li>
                {
                  "Process: shop drawings, finish samples, hold-point inspections, installation"
                }
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"gal-h"}
      >
        <div className={"opener"}>
          <h2 className={"lbl"} id={"gal-h"} data-idx={"( 04 )"}>
            {"As photographed"}
          </h2>
          <div className={"side"}>
            <p>
              {
                "Every photograph of the project, in the order of a walk through the space. Nothing is cropped."
              }
            </p>
          </div>
        </div>
        <div className={"gallery"}>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/souptown-a03.webp"}
                srcSet={
                  "/img/w400/souptown-a03.webp 400w, /img/w800/souptown-a03.webp 800w, /img/souptown-a03.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1406"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Lounge seating at SO/ Uptown Tower with sofas, armchairs and a pendant of glass petals"
                }
              />
            </div>
            <figcaption>{"Lounge seating."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/souptown-a04.webp"}
                srcSet={
                  "/img/w400/souptown-a04.webp 400w, /img/w800/souptown-a04.webp 800w, /img/souptown-a04.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1418"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Pale blue armchairs and a marble-topped table at SO/ Uptown Tower, with lit shelving behind"
                }
              />
            </div>
            <figcaption>{"Seating and marble table."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/souptown-a02.webp"}
                srcSet={
                  "/img/w400/souptown-a02.webp 400w, /img/w800/souptown-a02.webp 800w, /img/souptown-a02.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1410"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Grey sofa and tan armchair around a round table in the SO/ Uptown Tower reception"
                }
              />
            </div>
            <figcaption>{"Sofa and armchair."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/souptown-a05.webp"}
                srcSet={
                  "/img/w400/souptown-a05.webp 400w, /img/w800/souptown-a05.webp 800w, /img/souptown-a05.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Tables with blue upholstered chairs and lounge seating at SO/ Uptown Tower"
                }
              />
            </div>
            <figcaption>{"Tables and chairs."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/souptown-a06.webp"}
                srcSet={
                  "/img/w400/souptown-a06.webp 400w, /img/w800/souptown-a06.webp 800w, /img/souptown-a06.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1412"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Marble-topped table and chairs under the petal pendant at SO/ Uptown Tower"
                }
              />
            </div>
            <figcaption>{"Marble table and pendant."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/souptown-a07.webp"}
                srcSet={
                  "/img/w400/souptown-a07.webp 400w, /img/w800/souptown-a07.webp 800w, /img/souptown-a07.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1410"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Lounge by the window at SO/ Uptown Tower with a sofa, a patterned rug and pendant lights"
                }
              />
            </div>
            <figcaption>{"Lounge by the window."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/souptown-a08.webp"}
                srcSet={
                  "/img/w400/souptown-a08.webp 400w, /img/w800/souptown-a08.webp 800w, /img/souptown-a08.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Double-height reception at SO/ Uptown Tower with a cascade of glass petal pendants over the sofas"
                }
              />
            </div>
            <figcaption>{"The reception, full height."}</figcaption>
          </figure>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"making-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"making-h"} data-idx={"( 05 )"}>
            {"Materials and making"}
          </h2>
          <div className={"bodycol prose"}>
            <p>
              {
                "As on every Calibro project, each piece was detailed in a shop drawing for the project team's approval, sampled in the specified finishes, produced in audited UAE partner workshops and checked against the approved drawing before installation in the reception. The photograph shows the reception furniture as installed."
              }
            </p>
            <p className={"small"}>
              <a className={"link"} href={"/process"}>
                {"The six steps, from drawing to installation"}
              </a>
            </p>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"credits-h"}
      >
        <div className={"wrap-none"}>
          <div className={"opener"}>
            <h2 className={"lbl"} id={"credits-h"} data-idx={"( 06 )"}>
              {"Credits"}
            </h2>
            <div className={"side"}>
              <p>
                {
                  "The design is credited to the designer. Calibro is credited for engineering and production."
                }
              </p>
            </div>
          </div>
          <dl className={"facts four num tw:tabular-nums"}>
            <div>
              <dt>{"Interior design"}</dt>
              <dd>{"Project team"}</dd>
            </div>
            <div>
              <dt>{"Furniture"}</dt>
              <dd>{"Calibro, made to the designer's drawings"}</dd>
            </div>
            <div>
              <dt>{"Project type"}</dt>
              <dd>{"Hospitality · secondary reception"}</dd>
            </div>
            <div>
              <dt>{"Capabilities"}</dt>
              <dd>
                <a className={"caps-link"} href={"/ffe"}>
                  {"Contract FF&E"}
                </a>
                <a className={"caps-link"} href={"/joinery"}>
                  {"Joinery"}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"next-h"}
      >
        <div className={"opener"}>
          <h2 className={"lbl"} id={"next-h"} data-idx={"( 07 )"}>
            {"Next project"}
          </h2>
          <div className={"side"}>
            <a className={"link"} href={"/projects"}>
              {"All projects"}
            </a>
          </div>
        </div>
        <a className={"chapter portrait"} href={"/projects/beauport-tower"}>
          <div className={"ph"} style={{ maxWidth: "1080px" }}>
            <img
              src={"/img/beauport-living.webp"}
              srcSet={
                "/img/w400/beauport-living.webp 400w, /img/w800/beauport-living.webp 800w, /img/beauport-living.webp 1080w"
              }
              sizes={"(max-width: 760px) 100vw, (max-width: 1100px) 66vw, 33vw"}
              width={"1080"}
              height={"1410"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "Living room of a Beauport Tower residence in Dubai Marina with bespoke furniture by Calibro"
              }
            />
          </div>
          <div className={"cap num tw:tabular-nums"}>
            <span className={"n idx"}>{"→"}</span>
            <h3>{"Beauport Tower"}</h3>
            <div className={"r lbl"}>
              <span>{"Dubai Marina · Residence · 202.4 m²"}</span>
              <span className={"credit"}>{"Interior design M-Studio"}</span>
            </div>
          </div>
        </a>
      </section>
    </>
  );
}

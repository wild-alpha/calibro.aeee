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
                "M-Studio drew a residence in a tight palette of veneers, natural stone, upholstery and metal details, repeated across the living spaces and the suites so that the apartment reads as one piece."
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
                "Calibro engineered and produced the package. The design is M-Studio's; the shop drawings, samples, production in audited UAE partner workshops, quality control, delivery and installation are Calibro's."
              }
            </p>
            <ul>
              <li>{"Living room seating and tables"}</li>
              <li>{"Dining furniture"}</li>
              <li>{"Bedroom furniture"}</li>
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
                src={"/img/beauport-armchair.webp"}
                srcSet={
                  "/img/w400/beauport-armchair.webp 400w, /img/w800/beauport-armchair.webp 800w, /img/beauport-armchair.webp 960w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"960"}
                height={"1167"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Beauport Tower living room with a dark chenille armchair, a marble side table and a dark coffee table by Calibro, and an arc floor lamp in front of sheer curtains"
                }
              />
            </div>
            <figcaption>{"Armchair, side table and arc lamp."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a02.webp"}
                srcSet={
                  "/img/w400/beauport-a02.webp 400w, /img/w800/beauport-a02.webp 800w, /img/beauport-a02.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1410"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Beauport Tower living room with a cream sofa, a black coffee table and an arc floor lamp"
                }
              />
            </div>
            <figcaption>{"Sofa and arc lamp."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a03.webp"}
                srcSet={
                  "/img/w400/beauport-a03.webp 400w, /img/w800/beauport-a03.webp 800w, /img/beauport-a03.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "White armchair and black coffee table with an artwork in the Beauport Tower living room"
                }
              />
            </div>
            <figcaption>{"Armchair and artwork."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a05.webp"}
                srcSet={
                  "/img/w400/beauport-a05.webp 400w, /img/w800/beauport-a05.webp 800w, /img/beauport-a05.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Cream sofa and black sculptural coffee table under an arc lamp at Beauport Tower"
                }
              />
            </div>
            <figcaption>{"Living room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a06.webp"}
                srcSet={
                  "/img/w400/beauport-a06.webp 400w, /img/w800/beauport-a06.webp 800w, /img/beauport-a06.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1416"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining area at Beauport Tower: a round marble table with black curved chairs under a pendant, an artwork on the wall"
                }
              />
            </div>
            <figcaption>{"Dining area."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a07.webp"}
                srcSet={
                  "/img/w400/beauport-a07.webp 400w, /img/w800/beauport-a07.webp 800w, /img/beauport-a07.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining table with candlesticks and a vase at Beauport Tower, the living room beyond"
                }
              />
            </div>
            <figcaption>{"Dining table, detail."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a08.webp"}
                srcSet={
                  "/img/w400/beauport-a08.webp 400w, /img/w800/beauport-a08.webp 800w, /img/beauport-a08.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1376"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Round marble dining table and black chairs under a pendant at Beauport Tower"
                }
              />
            </div>
            <figcaption>{"Dining table."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a09.webp"}
                srcSet={
                  "/img/w400/beauport-a09.webp 400w, /img/w800/beauport-a09.webp 800w, /img/beauport-a09.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1412"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Corridor with dark joinery leading to a bedroom at Beauport Tower"
                }
              />
            </div>
            <figcaption>{"Corridor."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a10.webp"}
                srcSet={
                  "/img/w400/beauport-a10.webp 400w, /img/w800/beauport-a10.webp 800w, /img/beauport-a10.webp 1066w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1066"}
                height={"1392"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom at Beauport Tower with a tufted headboard, a panelled wall and a wall light"
                }
              />
            </div>
            <figcaption>{"Bedroom."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a11.webp"}
                srcSet={
                  "/img/w400/beauport-a11.webp 400w, /img/w800/beauport-a11.webp 800w, /img/beauport-a11.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Padded headboard, wall lamp and bedside unit in a Beauport Tower bedroom"
                }
              />
            </div>
            <figcaption>{"Headboard, detail."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a12.webp"}
                srcSet={
                  "/img/w400/beauport-a12.webp 400w, /img/w800/beauport-a12.webp 800w, /img/beauport-a12.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1410"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom at Beauport Tower with the bed, dark wardrobe joinery and wall lights"
                }
              />
            </div>
            <figcaption>{"Bedroom and wardrobes."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/beauport-a13.webp"}
                srcSet={
                  "/img/w400/beauport-a13.webp 400w, /img/w800/beauport-a13.webp 800w, /img/beauport-a13.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1412"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Beauport Tower bedroom with the bed, dark timber wardrobes and curtains"
                }
              />
            </div>
            <figcaption>{"Bedroom."}</figcaption>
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
                "As on every Calibro project, each piece was detailed in a shop drawing for M-Studio's approval, sampled in the specified finishes, produced in audited UAE partner workshops and checked against the approved drawing before installation in the apartment. The photograph shows the living room as furnished."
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
              <dd>{"M-Studio"}</dd>
            </div>
            <div>
              <dt>{"Furniture"}</dt>
              <dd>{"Calibro, made to the designer's drawings"}</dd>
            </div>
            <div>
              <dt>{"Project type"}</dt>
              <dd>{"Private residence"}</dd>
            </div>
            <div>
              <dt>{"Capabilities"}</dt>
              <dd>
                <a className={"caps-link"} href={"/bespoke-furniture"}>
                  {"Bespoke furniture"}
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
        <a className={"chapter"} href={"/projects/il-primo-penthouse"}>
          <div className={"ph"} style={{ maxWidth: "2560px" }}>
            <img
              src={"/img/ilprimo-living-2560.webp"}
              srcSet={
                "/img/w400/ilprimo-living-2560.webp 400w, /img/w800/ilprimo-living-2560.webp 800w, /img/w1400/ilprimo-living-2560.webp 1400w, /img/ilprimo-living-2560.webp 2560w"
              }
              sizes={"(max-width: 760px) 100vw, 82vw"}
              width={"2560"}
              height={"1706"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "Living room of the Il Primo penthouse in Downtown Dubai with bespoke furniture by Calibro"
              }
            />
          </div>
          <div className={"cap num tw:tabular-nums"}>
            <span className={"n idx"}>{"→"}</span>
            <h3>{"Il Primo Penthouse"}</h3>
            <div className={"r lbl"}>
              <span>{"Downtown Dubai · Penthouse · 492 m²"}</span>
              <span className={"credit"}>
                {"Interior design WEDO Interiors"}
              </span>
            </div>
          </div>
        </a>
      </section>
    </>
  );
}

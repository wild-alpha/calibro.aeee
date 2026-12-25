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
            <p className={"answer strong"} style={{ marginBottom: "1.2em" }}>
              {
                "WEDO Interiors designed the penthouse as one continuous interior: living and dining spaces opening onto the skyline, and private suites finished in the same palette. Every piece of furniture was drawn for its position in the room rather than selected from a collection, so each had to be made."
              }
            </p>
            <p>
              {
                "Calibro's task was to take those drawings and deliver them as built pieces, at the scale of a 492 m² residence and to a single programme: upholstered seating sized to the living room's proportions, tables and casegoods in the specified finishes, and beds and headboards detailed to the suites."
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
                "Calibro engineered and produced the loose furniture package. The design is WEDO Interiors'; the shop drawings, samples, production in audited UAE partner workshops, quality control, delivery and installation are Calibro's."
              }
            </p>
            <ul>
              <li>
                <strong>{"Living room:"}</strong>
                {
                  " modular sofas, lounge chairs with curved backs, coffee and side tables"
                }
              </li>
              <li>
                <strong>{"Dining room:"}</strong>
                {" dining table and dining chairs"}
              </li>
              <li>
                <strong>{"Private suites:"}</strong>
                {
                  " upholstered beds and headboards, bedside and dressing pieces"
                }
              </li>
              <li>
                <strong>{"Process:"}</strong>
                {
                  " shop drawings for each piece, finish samples and prototypes approved before production, hold-point inspections before delivery, installation on site"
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
            {"The penthouse, as furnished"}
          </h2>
          <div className={"side"}>
            <p>
              {
                "Twenty-two photographs, in the order of a walk through the apartment. Nothing is cropped."
              }
            </p>
          </div>
        </div>
        <div className={"gallery"}>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a01.webp"}
                srcSet={
                  "/img/w400/ilprimo-a01.webp 400w, /img/w800/ilprimo-a01.webp 800w, /img/w1400/ilprimo-a01.webp 1400w, /img/ilprimo-a01.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1920"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Living room of the Il Primo penthouse: a white modular sofa, a timber media wall, a dark lounge chair and a rug with curved bands, with the Downtown Dubai skyline behind floor-to-ceiling glass"
                }
              />
            </div>
            <figcaption>{"Living room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a02.webp"}
                srcSet={
                  "/img/w400/ilprimo-a02.webp 400w, /img/w800/ilprimo-a02.webp 800w, /img/w1400/ilprimo-a02.webp 1400w, /img/ilprimo-a02.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Family room of the Il Primo penthouse with a timber bookshelf wall around the television, a white sofa and a coffee table with a red marble top"
                }
              />
            </div>
            <figcaption>{"Family room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a03.webp"}
                srcSet={
                  "/img/w400/ilprimo-a03.webp 400w, /img/w800/ilprimo-a03.webp 800w, /img/w1400/ilprimo-a03.webp 1400w, /img/ilprimo-a03.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Living room of the Il Primo penthouse: timber shelving and media wall joinery, a white modular sofa and a plant by the window"
                }
              />
            </div>
            <figcaption>{"Living room, towards the media wall."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a04.webp"}
                srcSet={
                  "/img/w400/ilprimo-a04.webp 400w, /img/w800/ilprimo-a04.webp 800w, /img/w1400/ilprimo-a04.webp 1400w, /img/ilprimo-a04.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Corner of the Il Primo living room with a dark sculptural lounge chair by the glass wall, the skyline beyond and a glass chandelier above"
                }
              />
            </div>
            <figcaption>{"Lounge chair by the window."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a05.webp"}
                srcSet={
                  "/img/w400/ilprimo-a05.webp 400w, /img/w800/ilprimo-a05.webp 800w, /img/w1400/ilprimo-a05.webp 1400w, /img/ilprimo-a05.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "View from the Il Primo penthouse over Downtown Dubai, with a telescope on a tripod at the window"
                }
              />
            </div>
            <figcaption>{"The view from the living room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a06.webp"}
                srcSet={
                  "/img/w400/ilprimo-a06.webp 400w, /img/w800/ilprimo-a06.webp 800w, /img/w1400/ilprimo-a06.webp 1400w, /img/ilprimo-a06.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining area of the Il Primo penthouse: an oval table with green upholstered dining chairs, a decorative screen and a chandelier of glass leaves"
                }
              />
            </div>
            <figcaption>{"Dining area."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a07.webp"}
                srcSet={
                  "/img/w400/ilprimo-a07.webp 400w, /img/w800/ilprimo-a07.webp 800w, /img/w1400/ilprimo-a07.webp 1400w, /img/ilprimo-a07.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3834"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining table with green upholstered chairs by the window of the Il Primo penthouse, with a plant and the chandelier above"
                }
              />
            </div>
            <figcaption>{"Dining table by the window."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a08.webp"}
                srcSet={
                  "/img/w400/ilprimo-a08.webp 400w, /img/w800/ilprimo-a08.webp 800w, /img/w1400/ilprimo-a08.webp 1400w, /img/ilprimo-a08.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Detail of the Il Primo dining table: a ribbed bronze-toned base under a glass top, with a green dining chair"
                }
              />
            </div>
            <figcaption>{"Dining table base, detail."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a10.webp"}
                srcSet={
                  "/img/w400/ilprimo-a10.webp 400w, /img/w800/ilprimo-a10.webp 800w, /img/w1400/ilprimo-a10.webp 1400w, /img/ilprimo-a10.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Close view of a white upholstered sofa back in the Il Primo living room with a small dark side table and a trailing plant"
                }
              />
            </div>
            <figcaption>{"Sofa, detail."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a11.webp"}
                srcSet={
                  "/img/w400/ilprimo-a11.webp 400w, /img/w800/ilprimo-a11.webp 800w, /img/w1400/ilprimo-a11.webp 1400w, /img/ilprimo-a11.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3834"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Kitchen of the Il Primo penthouse with a green marble island and white upholstered bar stools"
                }
              />
            </div>
            <figcaption>{"Kitchen island."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a12.webp"}
                srcSet={
                  "/img/w400/ilprimo-a12.webp 400w, /img/w800/ilprimo-a12.webp 800w, /img/w1400/ilprimo-a12.webp 1400w, /img/ilprimo-a12.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Green marble kitchen island of the Il Primo penthouse with a white upholstered bar stool on timber legs"
                }
              />
            </div>
            <figcaption>{"Bar stool at the island."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a13.webp"}
                srcSet={
                  "/img/w400/ilprimo-a13.webp 400w, /img/w800/ilprimo-a13.webp 800w, /img/w1400/ilprimo-a13.webp 1400w, /img/ilprimo-a13.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Il Primo living room: a white sofa, a green marble-topped coffee table with a vase and a rug with curved bands"
                }
              />
            </div>
            <figcaption>{"Coffee table and sofa."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a14.webp"}
                srcSet={
                  "/img/w400/ilprimo-a14.webp 400w, /img/w800/ilprimo-a14.webp 800w, /img/w1400/ilprimo-a14.webp 1400w, /img/ilprimo-a14.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom of the Il Primo penthouse with an upholstered bed, a tall headboard wall, bedside pendant lights and a rug"
                }
              />
            </div>
            <figcaption>{"Bedroom."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a15.webp"}
                srcSet={
                  "/img/w400/ilprimo-a15.webp 400w, /img/w800/ilprimo-a15.webp 800w, /img/w1400/ilprimo-a15.webp 1400w, /img/ilprimo-a15.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom detail at Il Primo: a fluted headboard panel, a bedside unit with drawers and a black wall light"
                }
              />
            </div>
            <figcaption>{"Bedside, detail."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a16.webp"}
                srcSet={
                  "/img/w400/ilprimo-a16.webp 400w, /img/w800/ilprimo-a16.webp 800w, /img/w1400/ilprimo-a16.webp 1400w, /img/ilprimo-a16.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3412"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom at Il Primo with curved upholstered wall panels behind the bed and a pendant light"
                }
              />
            </div>
            <figcaption>{"Bedroom with curved panels."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a17.webp"}
                srcSet={
                  "/img/w400/ilprimo-a17.webp 400w, /img/w800/ilprimo-a17.webp 800w, /img/w1400/ilprimo-a17.webp 1400w, /img/ilprimo-a17.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Detail of the curved padded wall panels, a pendant lamp and a round bedside table in an Il Primo bedroom"
                }
              />
            </div>
            <figcaption>{"Headboard panels, detail."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a18.webp"}
                srcSet={
                  "/img/w400/ilprimo-a18.webp 400w, /img/w800/ilprimo-a18.webp 800w, /img/w1400/ilprimo-a18.webp 1400w, /img/ilprimo-a18.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Corridor of the Il Primo penthouse with a blue armchair, a mirror and the skyline through the window"
                }
              />
            </div>
            <figcaption>{"Corridor."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a19.webp"}
                srcSet={
                  "/img/w400/ilprimo-a19.webp 400w, /img/w800/ilprimo-a19.webp 800w, /img/w1400/ilprimo-a19.webp 1400w, /img/ilprimo-a19.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Entrance hall of the Il Primo penthouse with a glazed display cabinet, a mirror and a console with an upholstered stool"
                }
              />
            </div>
            <figcaption>{"Entrance hall."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a20.webp"}
                srcSet={
                  "/img/w400/ilprimo-a20.webp 400w, /img/w800/ilprimo-a20.webp 800w, /img/w1400/ilprimo-a20.webp 1400w, /img/ilprimo-a20.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom detail at Il Primo: grey upholstered headboard panels, pendant lights and a round bedside table"
                }
              />
            </div>
            <figcaption>{"Headboard and pendants."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a21.webp"}
                srcSet={
                  "/img/w400/ilprimo-a21.webp 400w, /img/w800/ilprimo-a21.webp 800w, /img/w1400/ilprimo-a21.webp 1400w, /img/ilprimo-a21.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1920"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Il Primo bedroom with white linen, padded headboard panels and the doorway to the en suite"
                }
              />
            </div>
            <figcaption>{"Bedroom and en suite."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-a22.webp"}
                srcSet={
                  "/img/w400/ilprimo-a22.webp 400w, /img/w800/ilprimo-a22.webp 800w, /img/w1400/ilprimo-a22.webp 1400w, /img/ilprimo-a22.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Angled padded headboard panels and pendant lamps in an Il Primo bedroom"
                }
              />
            </div>
            <figcaption>{"Headboard panels."}</figcaption>
          </figure>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"making-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"making-h"} data-idx={"( 05 )"}>
            {"Materials and making"}
          </h2>
          <div className={"bodycol prose"}>
            <p>
              {
                "As on every Calibro project, each piece was detailed in a shop drawing for WEDO Interiors' approval, sampled in the specified finishes, produced in an audited UAE partner workshop and checked against the approved drawing before it left for the tower, where Calibro's team installed it. The photographs show the upholstered modular seating and lounge chairs, the dining table and chairs, the marble-topped coffee tables and the upholstered beds and headboards."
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
            <dd>{"WEDO Interiors"}</dd>
          </div>
          <div>
            <dt>{"Furniture"}</dt>
            <dd>{"Calibro, made to the designer's drawings"}</dd>
          </div>
          <div>
            <dt>{"Project type"}</dt>
            <dd>{"Private residence · penthouse"}</dd>
          </div>
          <div>
            <dt>{"Capabilities"}</dt>
            <dd>
              <a className={"caps-link"} href={"/bespoke-furniture"}>
                {"Bespoke furniture"}
              </a>
              <a className={"caps-link"} href={"/delivery-installation"}>
                {"Installation"}
              </a>
            </dd>
          </div>
        </dl>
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
        <a className={"chapter"} href={"/projects/grand-bleu-tower-1"}>
          <div className={"ph"} style={{ maxWidth: "2560px" }}>
            <img
              src={"/img/grandbleu-living-2560.webp"}
              srcSet={
                "/img/w400/grandbleu-living-2560.webp 400w, /img/w800/grandbleu-living-2560.webp 800w, /img/w1400/grandbleu-living-2560.webp 1400w, /img/grandbleu-living-2560.webp 2560w"
              }
              sizes={"(max-width: 760px) 100vw, 82vw"}
              width={"2560"}
              height={"1706"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "Living room of a Grand Bleu Tower 1 residence with a bespoke white sofa, marble-clad media wall and brass ring pendant"
              }
            />
          </div>
          <div className={"cap num tw:tabular-nums"}>
            <span className={"n idx"}>{"( 02 )"}</span>
            <h3>{"Grand Bleu Tower 1"}</h3>
            <div className={"r lbl"}>
              <span>{"Emaar Beachfront · Residence · 195 m²"}</span>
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

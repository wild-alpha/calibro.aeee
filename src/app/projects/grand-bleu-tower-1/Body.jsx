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
                "WEDO Interiors designed the apartment as one calm palette: pale upholstery, a marble media wall with integrated shelving, and joinery that runs from the living room into the suites. Loose furniture and fixed joinery had to read as a single hand, so both came from one maker under one programme."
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
                "Calibro engineered and produced the package. The design is WEDO Interiors'; the shop drawings, samples, production in audited UAE partner workshops, quality control, delivery and installation are Calibro's."
              }
            </p>
            <ul>
              <li>
                {
                  "Living room: sofa, shelving unit and the marble-clad media wall"
                }
              </li>
              <li>{"Dining: table and chairs"}</li>
              <li>
                {"Suites: curved vanity unit and glazed wardrobe joinery"}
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
                src={"/img/grandbleu-a01.webp"}
                srcSet={
                  "/img/w400/grandbleu-a01.webp 400w, /img/w800/grandbleu-a01.webp 800w, /img/w1400/grandbleu-a01.webp 1400w, /img/grandbleu-a01.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Living room of the Grand Bleu Tower 1 residence: a marble-clad media wall with shelving joinery and a brass ring pendant"
                }
              />
            </div>
            <figcaption>{"Living room media wall."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a03.webp"}
                srcSet={
                  "/img/w400/grandbleu-a03.webp 400w, /img/w800/grandbleu-a03.webp 800w, /img/w1400/grandbleu-a03.webp 1400w, /img/grandbleu-a03.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining area at Grand Bleu Tower 1: a dark oval table with grey upholstered chairs and the sea beyond the window"
                }
              />
            </div>
            <figcaption>{"Dining area."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a04.webp"}
                srcSet={
                  "/img/w400/grandbleu-a04.webp 400w, /img/w800/grandbleu-a04.webp 800w, /img/w1400/grandbleu-a04.webp 1400w, /img/grandbleu-a04.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining table and chairs by the window at Grand Bleu Tower 1, with the beach and sea below"
                }
              />
            </div>
            <figcaption>{"Dining table by the window."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a05.webp"}
                srcSet={
                  "/img/w400/grandbleu-a05.webp 400w, /img/w800/grandbleu-a05.webp 800w, /img/w1400/grandbleu-a05.webp 1400w, /img/grandbleu-a05.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1920"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Kitchen at Grand Bleu Tower 1 with a marble backsplash, timber cabinets and white bar stools at the island"
                }
              />
            </div>
            <figcaption>{"Kitchen."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a06.webp"}
                srcSet={
                  "/img/w400/grandbleu-a06.webp 400w, /img/w800/grandbleu-a06.webp 800w, /img/w1400/grandbleu-a06.webp 1400w, /img/grandbleu-a06.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3834"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Kitchen island with a marble top and white upholstered bar stools under a brass pendant at Grand Bleu Tower 1"
                }
              />
            </div>
            <figcaption>{"Kitchen island."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a07.webp"}
                srcSet={
                  "/img/w400/grandbleu-a07.webp 400w, /img/w800/grandbleu-a07.webp 800w, /img/w1400/grandbleu-a07.webp 1400w, /img/grandbleu-a07.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom at Grand Bleu Tower 1 with a teal bedspread, a marble headboard wall and the sea through the window"
                }
              />
            </div>
            <figcaption>{"Main bedroom."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a08.webp"}
                srcSet={
                  "/img/w400/grandbleu-a08.webp 400w, /img/w800/grandbleu-a08.webp 800w, /img/w1400/grandbleu-a08.webp 1400w, /img/grandbleu-a08.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1920"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom at Grand Bleu Tower 1 with teal bedding, television joinery and the sea view"
                }
              />
            </div>
            <figcaption>{"Main bedroom, towards the window."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a09.webp"}
                srcSet={
                  "/img/w400/grandbleu-a09.webp 400w, /img/w800/grandbleu-a09.webp 800w, /img/w1400/grandbleu-a09.webp 1400w, /img/grandbleu-a09.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bed with a marble headboard wall, a round teal bedside unit and a pendant light at Grand Bleu Tower 1"
                }
              />
            </div>
            <figcaption>{"Bedside, detail."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a10.webp"}
                srcSet={
                  "/img/w400/grandbleu-a10.webp 400w, /img/w800/grandbleu-a10.webp 800w, /img/w1400/grandbleu-a10.webp 1400w, /img/grandbleu-a10.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dressing room at Grand Bleu Tower 1 with bronze-framed glazed wardrobes and a curved island unit"
                }
              />
            </div>
            <figcaption>{"Dressing room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a11.webp"}
                srcSet={
                  "/img/w400/grandbleu-a11.webp 400w, /img/w800/grandbleu-a11.webp 800w, /img/w1400/grandbleu-a11.webp 1400w, /img/grandbleu-a11.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Curved vanity and island unit of the Grand Bleu Tower 1 dressing room, with the glazed wardrobe joinery behind"
                }
              />
            </div>
            <figcaption>{"Vanity and wardrobes."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a12.webp"}
                srcSet={
                  "/img/w400/grandbleu-a12.webp 400w, /img/w800/grandbleu-a12.webp 800w, /img/w1400/grandbleu-a12.webp 1400w, /img/grandbleu-a12.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Detail of the curved dressing island at Grand Bleu Tower 1: a glass top over leather-lined trays"
                }
              />
            </div>
            <figcaption>{"Dressing island, detail."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a13.webp"}
                srcSet={
                  "/img/w400/grandbleu-a13.webp 400w, /img/w800/grandbleu-a13.webp 800w, /img/w1400/grandbleu-a13.webp 1400w, /img/grandbleu-a13.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Study corner of a bedroom at Grand Bleu Tower 1 with a wavy red-framed mirror and a pink upholstered chair"
                }
              />
            </div>
            <figcaption>{"Study corner."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a14.webp"}
                srcSet={
                  "/img/w400/grandbleu-a14.webp 400w, /img/w800/grandbleu-a14.webp 800w, /img/w1400/grandbleu-a14.webp 1400w, /img/grandbleu-a14.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom at Grand Bleu Tower 1 with pink forest wallpaper, a wavy red mirror light and a white bed"
                }
              />
            </div>
            <figcaption>{"Second bedroom."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a15.webp"}
                srcSet={
                  "/img/w400/grandbleu-a15.webp 400w, /img/w800/grandbleu-a15.webp 800w, /img/w1400/grandbleu-a15.webp 1400w, /img/grandbleu-a15.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dark red upholstered headboard and a white bedside cabinet in a bedroom at Grand Bleu Tower 1"
                }
              />
            </div>
            <figcaption>{"Headboard and bedside."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a16.webp"}
                srcSet={
                  "/img/w400/grandbleu-a16.webp 400w, /img/w800/grandbleu-a16.webp 800w, /img/w1400/grandbleu-a16.webp 1400w, /img/grandbleu-a16.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Balcony at Grand Bleu Tower 1 with a hanging egg chair and the sea beyond the glass balustrade"
                }
              />
            </div>
            <figcaption>{"Balcony."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a17.webp"}
                srcSet={
                  "/img/w400/grandbleu-a17.webp 400w, /img/w800/grandbleu-a17.webp 800w, /img/w1400/grandbleu-a17.webp 1400w, /img/grandbleu-a17.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Balcony with chairs at Grand Bleu Tower 1, the marina towers behind"
                }
              />
            </div>
            <figcaption>{"Balcony, towards the marina."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a18.webp"}
                srcSet={
                  "/img/w400/grandbleu-a18.webp 400w, /img/w800/grandbleu-a18.webp 800w, /img/w1400/grandbleu-a18.webp 1400w, /img/grandbleu-a18.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1708"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining area at Grand Bleu Tower 1 with a dark table and grey chairs, the window beyond"
                }
              />
            </div>
            <figcaption>{"Dining area."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a19.webp"}
                srcSet={
                  "/img/w400/grandbleu-a19.webp 400w, /img/w800/grandbleu-a19.webp 800w, /img/w1400/grandbleu-a19.webp 1400w, /img/grandbleu-a19.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Living room at Grand Bleu Tower 1 with the marble media wall, a brass pendant and a white sofa"
                }
              />
            </div>
            <figcaption>{"Living room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a20.webp"}
                srcSet={
                  "/img/w400/grandbleu-a20.webp 400w, /img/w800/grandbleu-a20.webp 800w, /img/w1400/grandbleu-a20.webp 1400w, /img/grandbleu-a20.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Coffee table with a vase and an open book in front of the sofa at Grand Bleu Tower 1"
                }
              />
            </div>
            <figcaption>{"Coffee table, detail."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a21.webp"}
                srcSet={
                  "/img/w400/grandbleu-a21.webp 400w, /img/w800/grandbleu-a21.webp 800w, /img/w1400/grandbleu-a21.webp 1400w, /img/grandbleu-a21.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Oval dining table and upholstered chairs by the window at Grand Bleu Tower 1"
                }
              />
            </div>
            <figcaption>{"Dining table."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-a22.webp"}
                srcSet={
                  "/img/w400/grandbleu-a22.webp 400w, /img/w800/grandbleu-a22.webp 800w, /img/w1400/grandbleu-a22.webp 1400w, /img/grandbleu-a22.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Open-plan living and dining at Grand Bleu Tower 1 with the kitchen beyond and a brass ring pendant"
                }
              />
            </div>
            <figcaption>{"Living and dining."}</figcaption>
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
                "As on every Calibro project, the loose furniture and the fixed joinery were detailed in shop drawings for WEDO Interiors' approval, sampled in the specified finishes, produced in audited UAE partner workshops and checked against the approved drawings before installation. The photographs show the white sofa and shelving, the marble-clad media wall, the dining furniture and the curved vanity and glazed wardrobe joinery."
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
              <dd>{"WEDO Interiors"}</dd>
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
        <a className={"chapter"} href={"/projects/study-house"}>
          <div className={"ph"} style={{ maxWidth: "2560px" }}>
            <img
              src={"/img/studyhouse-cinema-2560.webp"}
              srcSet={
                "/img/w400/studyhouse-cinema-2560.webp 400w, /img/w800/studyhouse-cinema-2560.webp 800w, /img/w1400/studyhouse-cinema-2560.webp 1400w, /img/studyhouse-cinema-2560.webp 2560w"
              }
              sizes={"(max-width: 760px) 100vw, 82vw"}
              width={"2560"}
              height={"1706"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "Private cinema at Study House, Al Khawaneej, with two tiers of bespoke reclining sofas by Calibro"
              }
            />
          </div>
          <div className={"cap num tw:tabular-nums"}>
            <span className={"n idx"}>{"→"}</span>
            <h3>{"Study House"}</h3>
            <div className={"r lbl"}>
              <span>{"Al Khawaneej · Private cinema · 203.9 m²"}</span>
              <span className={"credit"}>
                {"Interior design ISTO Architecture"}
              </span>
            </div>
          </div>
        </a>
      </section>
    </>
  );
}

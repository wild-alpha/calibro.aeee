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
                "ISTO Architecture drew a cinema room where the seating is the architecture: two stepped tiers of recliners, upholstered to match the room's palette, with the mechanisms and the ergonomics hidden inside a calm, continuous form."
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
                "Calibro engineered and produced the package. The design is ISTO Architecture's; the shop drawings, samples, production in audited UAE partner workshops, quality control, delivery and installation are Calibro's."
              }
            </p>
            <ul>
              <li>{"Two tiers of bespoke reclining sofas"}</li>
              <li>{"Upholstery to the specified fabrics"}</li>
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
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a01.webp"}
                srcSet={
                  "/img/w400/studyhouse-a01.webp 400w, /img/w800/studyhouse-a01.webp 800w, /img/w1400/studyhouse-a01.webp 1400w, /img/studyhouse-a01.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Private cinema at Study House with rows of reclining sofas facing the screen"
                }
              />
            </div>
            <figcaption>{"The cinema room."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a02.webp"}
                srcSet={
                  "/img/w400/studyhouse-a02.webp 400w, /img/w800/studyhouse-a02.webp 800w, /img/w1400/studyhouse-a02.webp 1400w, /img/studyhouse-a02.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Cinema at Study House: rows of beige reclining sofas under a star ceiling with wall lights"
                }
              />
            </div>
            <figcaption>{"Recliners under the star ceiling."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a03.webp"}
                srcSet={
                  "/img/w400/studyhouse-a03.webp 400w, /img/w800/studyhouse-a03.webp 800w, /img/w1400/studyhouse-a03.webp 1400w, /img/studyhouse-a03.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Detail of a cinema recliner armrest with its controls at Study House"
                }
              />
            </div>
            <figcaption>{"Recliner controls."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a04.webp"}
                srcSet={
                  "/img/w400/studyhouse-a04.webp 400w, /img/w800/studyhouse-a04.webp 800w, /img/w1400/studyhouse-a04.webp 1400w, /img/studyhouse-a04.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Reclining cinema sofas with a black floor lamp at Study House"
                }
              />
            </div>
            <figcaption>{"Recliners and floor lamp."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a05.webp"}
                srcSet={
                  "/img/w400/studyhouse-a05.webp 400w, /img/w800/studyhouse-a05.webp 800w, /img/w1400/studyhouse-a05.webp 1400w, /img/studyhouse-a05.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Two rows of beige reclining sofas in the Study House cinema"
                }
              />
            </div>
            <figcaption>{"Two tiers of recliners."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a06.webp"}
                srcSet={
                  "/img/w400/studyhouse-a06.webp 400w, /img/w800/studyhouse-a06.webp 800w, /img/w1400/studyhouse-a06.webp 1400w, /img/studyhouse-a06.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Detail of a recliner with its black side table in the Study House cinema"
                }
              />
            </div>
            <figcaption>{"Recliner and side table."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a07.webp"}
                srcSet={
                  "/img/w400/studyhouse-a07.webp 400w, /img/w800/studyhouse-a07.webp 800w, /img/w1400/studyhouse-a07.webp 1400w, /img/studyhouse-a07.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Reclining sofas of the Study House cinema seen from the side"
                }
              />
            </div>
            <figcaption>{"Recliners, side view."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a08.webp"}
                srcSet={
                  "/img/w400/studyhouse-a08.webp 400w, /img/w800/studyhouse-a08.webp 800w, /img/w1400/studyhouse-a08.webp 1400w, /img/studyhouse-a08.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Armrest and side table detail of a recliner at Study House"
                }
              />
            </div>
            <figcaption>{"Armrest, detail."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a09.webp"}
                srcSet={
                  "/img/w400/studyhouse-a09.webp 400w, /img/w800/studyhouse-a09.webp 800w, /img/w1400/studyhouse-a09.webp 1400w, /img/studyhouse-a09.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={"Cinema rows with floor lamps at Study House"}
              />
            </div>
            <figcaption>{"Cinema rows."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a10.webp"}
                srcSet={
                  "/img/w400/studyhouse-a10.webp 400w, /img/w800/studyhouse-a10.webp 800w, /img/w1400/studyhouse-a10.webp 1400w, /img/studyhouse-a10.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Recliner with a swing-out black side table at Study House"
                }
              />
            </div>
            <figcaption>{"Recliner with side table."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a11.webp"}
                srcSet={
                  "/img/w400/studyhouse-a11.webp 400w, /img/w800/studyhouse-a11.webp 800w, /img/w1400/studyhouse-a11.webp 1400w, /img/studyhouse-a11.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Reclining sofas under the star ceiling of the Study House cinema"
                }
              />
            </div>
            <figcaption>{"Under the star ceiling."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a13.webp"}
                srcSet={
                  "/img/w400/studyhouse-a13.webp 400w, /img/w800/studyhouse-a13.webp 800w, /img/w1400/studyhouse-a13.webp 1400w, /img/studyhouse-a13.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Recliners seen from the side under the star ceiling at Study House"
                }
              />
            </div>
            <figcaption>{"Side view."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a14.webp"}
                srcSet={
                  "/img/w400/studyhouse-a14.webp 400w, /img/w800/studyhouse-a14.webp 800w, /img/w1400/studyhouse-a14.webp 1400w, /img/studyhouse-a14.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "A recliner armrest with a round black side table at Study House"
                }
              />
            </div>
            <figcaption>{"Side table, detail."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a15.webp"}
                srcSet={
                  "/img/w400/studyhouse-a15.webp 400w, /img/w800/studyhouse-a15.webp 800w, /img/w1400/studyhouse-a15.webp 1400w, /img/studyhouse-a15.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Two recliners with their footrests raised in the Study House cinema"
                }
              />
            </div>
            <figcaption>{"Recliners extended."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a16.webp"}
                srcSet={
                  "/img/w400/studyhouse-a16.webp 400w, /img/w800/studyhouse-a16.webp 800w, /img/w1400/studyhouse-a16.webp 1400w, /img/studyhouse-a16.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Lounge at Study House with a dark velvet sectional sofa facing a large screen"
                }
              />
            </div>
            <figcaption>{"Lounge and screen."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a17.webp"}
                srcSet={
                  "/img/w400/studyhouse-a17.webp 400w, /img/w800/studyhouse-a17.webp 800w, /img/w1400/studyhouse-a17.webp 1400w, /img/studyhouse-a17.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={"Sectional sofa and curtains in the Study House lounge"}
              />
            </div>
            <figcaption>{"Lounge sofa."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a18.webp"}
                srcSet={
                  "/img/w400/studyhouse-a18.webp 400w, /img/w800/studyhouse-a18.webp 800w, /img/w1400/studyhouse-a18.webp 1400w, /img/studyhouse-a18.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1854"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Study at Study House with white and green swivel chairs around a round table and the garden beyond"
                }
              />
            </div>
            <figcaption>{"The study."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a19.webp"}
                srcSet={
                  "/img/w400/studyhouse-a19.webp 400w, /img/w800/studyhouse-a19.webp 800w, /img/w1400/studyhouse-a19.webp 1400w, /img/studyhouse-a19.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Olive tree, swivel chair and timber desk in the Study House study"
                }
              />
            </div>
            <figcaption>{"Desk and chair."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a20.webp"}
                srcSet={
                  "/img/w400/studyhouse-a20.webp 400w, /img/w800/studyhouse-a20.webp 800w, /img/w1400/studyhouse-a20.webp 1400w, /img/studyhouse-a20.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "The study at Study House with swivel chairs, a round table and a ceiling fan"
                }
              />
            </div>
            <figcaption>{"The study, wide view."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a21.webp"}
                srcSet={
                  "/img/w400/studyhouse-a21.webp 400w, /img/w800/studyhouse-a21.webp 800w, /img/w1400/studyhouse-a21.webp 1400w, /img/studyhouse-a21.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "White swivel chair at a desk by the blinds at Study House"
                }
              />
            </div>
            <figcaption>{"Desk chair."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a22.webp"}
                srcSet={
                  "/img/w400/studyhouse-a22.webp 400w, /img/w800/studyhouse-a22.webp 800w, /img/w1400/studyhouse-a22.webp 1400w, /img/studyhouse-a22.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Swivel chairs around a round table in the Study House study"
                }
              />
            </div>
            <figcaption>{"Round table and chairs."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a23.webp"}
                srcSet={
                  "/img/w400/studyhouse-a23.webp 400w, /img/w800/studyhouse-a23.webp 800w, /img/w1400/studyhouse-a23.webp 1400w, /img/studyhouse-a23.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3666"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Sofa with an orange round pouf and an olive tree in the Study House study"
                }
              />
            </div>
            <figcaption>{"Sofa and pouf."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a24.webp"}
                srcSet={
                  "/img/w400/studyhouse-a24.webp 400w, /img/w800/studyhouse-a24.webp 800w, /img/w1400/studyhouse-a24.webp 1400w, /img/studyhouse-a24.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={"Detail of a green upholstered chair edge at Study House"}
              />
            </div>
            <figcaption>{"Upholstery, detail."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a25.webp"}
                srcSet={
                  "/img/w400/studyhouse-a25.webp 400w, /img/w800/studyhouse-a25.webp 800w, /img/w1400/studyhouse-a25.webp 1400w, /img/studyhouse-a25.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2560"}
                height={"1706"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Office chair at a desk with the garden beyond at Study House"
                }
              />
            </div>
            <figcaption>{"Desk by the window."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-a26.webp"}
                srcSet={
                  "/img/w400/studyhouse-a26.webp 400w, /img/w800/studyhouse-a26.webp 800w, /img/w1400/studyhouse-a26.webp 1400w, /img/studyhouse-a26.webp 2560w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"2560"}
                height={"3840"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "The study at Study House with chairs around the round table and a ceiling fan"
                }
              />
            </div>
            <figcaption>{"The study."}</figcaption>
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
                "As on every Calibro project, the seating was detailed in shop drawings for ISTO Architecture's approval, sampled in the specified upholstery, produced in an audited UAE partner workshop and checked against the approved drawings before installation on the tiered floor. The photographs show the two tiers of reclining sofas."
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
              <dd>{"ISTO Architecture"}</dd>
            </div>
            <div>
              <dt>{"Furniture"}</dt>
              <dd>{"Calibro, made to the designer's drawings"}</dd>
            </div>
            <div>
              <dt>{"Project type"}</dt>
              <dd>{"Private residence · cinema room"}</dd>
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
        <a className={"chapter portrait"} href={"/projects/sobha-s-tower"}>
          <div className={"ph"} style={{ maxWidth: "1080px" }}>
            <img
              src={"/img/sobha-lounge.webp"}
              srcSet={
                "/img/w400/sobha-lounge.webp 400w, /img/w800/sobha-lounge.webp 800w, /img/sobha-lounge.webp 1080w"
              }
              sizes={"(max-width: 760px) 100vw, (max-width: 1100px) 66vw, 33vw"}
              width={"1080"}
              height={"1440"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "Lounge corner of the Sobha – The S Tower penthouse with bespoke sculptural armchairs by Calibro"
              }
            />
          </div>
          <div className={"cap num tw:tabular-nums"}>
            <span className={"n idx"}>{"→"}</span>
            <h3>{"Sobha – The S Tower"}</h3>
            <div className={"r lbl"}>
              <span>{"Dubai · Penthouse · 624 m²"}</span>
              <span className={"credit"}>
                {"Interior design FF+D Architects"}
              </span>
            </div>
          </div>
        </a>
      </section>
    </>
  );
}

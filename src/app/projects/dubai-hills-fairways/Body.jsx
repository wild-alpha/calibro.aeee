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
                "Jadex Studio conceived the villa as a fully integrated interior, with every furnishing designed for its room and its proportion. The furniture had to respond to the scale of each space, from the double-height living room to the bedrooms, with one palette of materials throughout."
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
                "Calibro engineered and produced the package. The design is Jadex Studio's; the shop drawings, samples, production in audited UAE partner workshops, quality control, delivery and installation are Calibro's."
              }
            </p>
            <ul>
              <li>
                {
                  "Living room: sofas and seating at the scale of the double-height space"
                }
              </li>
              <li>{"Dining furniture"}</li>
              <li>
                {"Bedrooms: beds, headboards, bedside and dressing pieces"}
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
                src={"/img/dubaihills-a02.webp"}
                srcSet={
                  "/img/w400/dubaihills-a02.webp 400w, /img/w800/dubaihills-a02.webp 800w, /img/dubaihills-a02.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1418"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining room of the Dubai Hills Fairways villa with a timber table, brown upholstered chairs and a pendant"
                }
              />
            </div>
            <figcaption>{"Dining room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a03.webp"}
                srcSet={
                  "/img/w400/dubaihills-a03.webp 400w, /img/w800/dubaihills-a03.webp 800w, /img/dubaihills-a03.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Round marble-topped dining table with upholstered chairs under a ring chandelier and a timber ceiling at Dubai Hills Fairways"
                }
              />
            </div>
            <figcaption>{"Round dining table."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a04.webp"}
                srcSet={
                  "/img/w400/dubaihills-a04.webp 400w, /img/w800/dubaihills-a04.webp 800w, /img/dubaihills-a04.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1402"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Living room of the Dubai Hills Fairways villa seen from the mezzanine, with the sofa and chandelier"
                }
              />
            </div>
            <figcaption>{"Living room from above."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a07.webp"}
                srcSet={
                  "/img/w400/dubaihills-a07.webp 400w, /img/w800/dubaihills-a07.webp 800w, /img/dubaihills-a07.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1410"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Open-plan living and dining at Dubai Hills Fairways with a sofa, a round dining table, a ring pendant and the marble wall"
                }
              />
            </div>
            <figcaption>{"Living and dining."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a09.webp"}
                srcSet={
                  "/img/w400/dubaihills-a09.webp 400w, /img/w800/dubaihills-a09.webp 800w, /img/dubaihills-a09.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1412"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Kitchen of the Dubai Hills Fairways villa: an island with bar stools, dark glazed cabinets and a crystal pendant"
                }
              />
            </div>
            <figcaption>{"Kitchen."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a10.webp"}
                srcSet={
                  "/img/w400/dubaihills-a10.webp 400w, /img/w800/dubaihills-a10.webp 800w, /img/dubaihills-a10.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Kitchen island with tan leather bar stools under a branch pendant at Dubai Hills Fairways"
                }
              />
            </div>
            <figcaption>{"Kitchen island."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a11.webp"}
                srcSet={
                  "/img/w400/dubaihills-a11.webp 400w, /img/w800/dubaihills-a11.webp 800w, /img/dubaihills-a11.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining area with a timber table and chairs by the garden window at Dubai Hills Fairways"
                }
              />
            </div>
            <figcaption>{"Dining by the garden."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a12.webp"}
                srcSet={
                  "/img/w400/dubaihills-a12.webp 400w, /img/w800/dubaihills-a12.webp 800w, /img/dubaihills-a12.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1412"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Kitchen island with bar stools and a branch-like pendant at Dubai Hills Fairways"
                }
              />
            </div>
            <figcaption>{"Island and pendant."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a13.webp"}
                srcSet={
                  "/img/w400/dubaihills-a13.webp 400w, /img/w800/dubaihills-a13.webp 800w, /img/dubaihills-a13.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom of the Dubai Hills Fairways villa with an upholstered bed, timber wall panelling and a rug"
                }
              />
            </div>
            <figcaption>{"Bedroom."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a14.webp"}
                srcSet={
                  "/img/w400/dubaihills-a14.webp 400w, /img/dubaihills-a14.webp 792w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"792"}
                height={"1254"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom with a bed and timber wardrobe joinery at Dubai Hills Fairways"
                }
              />
            </div>
            <figcaption>{"Bedroom and wardrobes."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a15.webp"}
                srcSet={
                  "/img/w400/dubaihills-a15.webp 400w, /img/w800/dubaihills-a15.webp 800w, /img/dubaihills-a15.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom at Dubai Hills Fairways with a white bed, timber panelled walls and concealed lighting"
                }
              />
            </div>
            <figcaption>{"Bedroom."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a16.webp"}
                srcSet={
                  "/img/w400/dubaihills-a16.webp 400w, /img/w800/dubaihills-a16.webp 800w, /img/dubaihills-a16.webp 983w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"983"}
                height={"1422"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dressing room at Dubai Hills Fairways with dark glazed wardrobes and a terracotta sculptural chair at the vanity"
                }
              />
            </div>
            <figcaption>{"Dressing room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a05.webp"}
                srcSet={
                  "/img/w400/dubaihills-a05.webp 400w, /img/w800/dubaihills-a05.webp 800w, /img/dubaihills-a05.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1412"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Double-height living room at Dubai Hills Fairways: a marble feature wall with the television, a white modular sofa and a ring chandelier"
                }
              />
            </div>
            <figcaption>{"Living room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a06.webp"}
                srcSet={
                  "/img/w400/dubaihills-a06.webp 400w, /img/w800/dubaihills-a06.webp 800w, /img/dubaihills-a06.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dubai Hills Fairways living room with white sofas, round coffee tables, a ring pendant and the marble wall"
                }
              />
            </div>
            <figcaption>{"Sofas and coffee tables."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-a08.webp"}
                srcSet={
                  "/img/w400/dubaihills-a08.webp 400w, /img/w800/dubaihills-a08.webp 800w, /img/dubaihills-a08.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1414"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "The Dubai Hills Fairways living room from above: sofas around a round marble coffee table under the ring pendant"
                }
              />
            </div>
            <figcaption>{"Living room from above."}</figcaption>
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
                "As on every Calibro project, each piece was detailed in a shop drawing for Jadex Studio's approval, sampled in the specified finishes, produced in audited UAE partner workshops and checked against the approved drawing before delivery and installation in the villa. The photographs show the living room seating under the double-height ceiling and a bedroom with its upholstered bed and headboard."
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
              <dd>{"Jadex Studio"}</dd>
            </div>
            <div>
              <dt>{"Furniture"}</dt>
              <dd>{"Calibro, made to the designer's drawings"}</dd>
            </div>
            <div>
              <dt>{"Project type"}</dt>
              <dd>{"Private residence · villa"}</dd>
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
        <a className={"chapter"} href={"/projects/private-office-vision-tower"}>
          <div className={"ph"} style={{ maxWidth: "1874px" }}>
            <img
              src={"/img/office-vision.webp"}
              srcSet={
                "/img/w400/office-vision.webp 400w, /img/w800/office-vision.webp 800w, /img/w1400/office-vision.webp 1400w, /img/office-vision.webp 1874w"
              }
              sizes={"(max-width: 760px) 100vw, 82vw"}
              width={"1874"}
              height={"1312"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "Executive lounge in a private office at Vision Tower with a bespoke curved sofa and tub chairs"
              }
            />
          </div>
          <div className={"cap num tw:tabular-nums"}>
            <span className={"n idx"}>{"→"}</span>
            <h3>{"Private Office, Vision Tower"}</h3>
            <div className={"r lbl"}>
              <span>{"Business Bay · Workplace · 2,185 m²"}</span>
              <span className={"credit"}>
                {"Interior design BH Architects"}
              </span>
            </div>
          </div>
        </a>
      </section>
    </>
  );
}

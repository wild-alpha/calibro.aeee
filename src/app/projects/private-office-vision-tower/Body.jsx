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
                "BH Architects designed a workplace with the finish of a residence: executive rooms, meeting spaces, collaborative areas and lounges in one palette. The furniture had to carry that finish and stand up to everyday office use."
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
                "Calibro engineered and produced the package. The design is BH Architects'; the shop drawings, samples, production in audited UAE partner workshops, quality control, delivery and installation are Calibro's."
              }
            </p>
            <ul>
              <li>{"Executive workstations and desking"}</li>
              <li>{"Meeting tables and conference furniture"}</li>
              <li>
                {
                  "Lounge and collaborative seating, including the curved sofa and tub chairs of the executive lounge"
                }
              </li>
              <li>{"Integrated storage and credenzas"}</li>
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
                src={"/img/office-a03.webp"}
                srcSet={
                  "/img/w400/office-a03.webp 400w, /img/w800/office-a03.webp 800w, /img/office-a03.webp 1440w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"1440"}
                height={"1040"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Open-plan workstations with task chairs and yellow storage units in the Vision Tower private office"
                }
              />
            </div>
            <figcaption>{"Workstations."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/office-a04.webp"}
                srcSet={
                  "/img/w400/office-a04.webp 400w, /img/w800/office-a04.webp 800w, /img/office-a04.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1538"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Executive office at Vision Tower with a dark desk, a leather chair, shelving and the window"
                }
              />
            </div>
            <figcaption>{"Executive office."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/office-a01.webp"}
                srcSet={
                  "/img/w400/office-a01.webp 400w, /img/w800/office-a01.webp 800w, /img/office-a01.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1344"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Meeting table with task chairs and a yellow storage unit in the Vision Tower office"
                }
              />
            </div>
            <figcaption>{"Meeting table."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/office-a02.webp"}
                srcSet={
                  "/img/w400/office-a02.webp 400w, /img/w800/office-a02.webp 800w, /img/office-a02.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1162"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Executive lounge at Vision Tower: a curved cream sofa, tub chairs and a round coffee table by the curved glass wall"
                }
              />
            </div>
            <figcaption>{"Executive lounge."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/office-a05.webp"}
                srcSet={
                  "/img/w400/office-a05.webp 400w, /img/w800/office-a05.webp 800w, /img/office-a05.webp 1440w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"1440"}
                height={"1080"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Meeting room at Vision Tower with a long white table, white chairs and a timber slat ceiling"
                }
              />
            </div>
            <figcaption>{"Meeting room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/office-a06.webp"}
                srcSet={
                  "/img/w400/office-a06.webp 400w, /img/office-a06.webp 646w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"646"}
                height={"906"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Meeting room at Vision Tower with a long table, tan upholstered chairs, a plant and the window"
                }
              />
            </div>
            <figcaption>{"Meeting room with tan chairs."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/office-a08.webp"}
                srcSet={
                  "/img/w400/office-a08.webp 400w, /img/w800/office-a08.webp 800w, /img/office-a08.webp 1440w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"1440"}
                height={"1044"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Boardroom at Vision Tower with a white table and chairs under a linear pendant, the lounge beyond"
                }
              />
            </div>
            <figcaption>{"Boardroom."}</figcaption>
          </figure>
          <figure className={""}>
            <div className={"ph"}>
              <img
                src={"/img/office-a09.webp"}
                srcSet={
                  "/img/w400/office-a09.webp 400w, /img/w800/office-a09.webp 800w, /img/office-a09.webp 1440w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"1440"}
                height={"1044"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Corridor at the Vision Tower office with curved glass partitions and a timber slat ceiling"
                }
              />
            </div>
            <figcaption>{"Corridor and glass partitions."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/office-a10.webp"}
                srcSet={
                  "/img/w400/office-a10.webp 400w, /img/w800/office-a10.webp 800w, /img/office-a10.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1416"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Meeting table with tan leather chairs by the window at Vision Tower"
                }
              />
            </div>
            <figcaption>{"Meeting table by the window."}</figcaption>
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
                "As on every Calibro project, each piece was detailed in a shop drawing for BH Architects' approval, sampled in the specified finishes, produced in audited UAE partner workshops and checked against the approved drawing before installation in the office. The photograph shows the curved sofa and tub chairs of the executive lounge."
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
              <dd>{"BH Architects"}</dd>
            </div>
            <div>
              <dt>{"Furniture"}</dt>
              <dd>{"Calibro, made to the designer's drawings"}</dd>
            </div>
            <div>
              <dt>{"Project type"}</dt>
              <dd>{"Workplace"}</dd>
            </div>
            <div>
              <dt>{"Capabilities"}</dt>
              <dd>
                <a className={"caps-link"} href={"/ffe"}>
                  {"Contract FF&E"}
                </a>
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
        <a className={"chapter portrait"} href={"/projects/so-uptown-tower"}>
          <div className={"ph"} style={{ maxWidth: "1080px" }}>
            <img
              src={"/img/souptown-reception.webp"}
              srcSet={
                "/img/w400/souptown-reception.webp 400w, /img/w800/souptown-reception.webp 800w, /img/souptown-reception.webp 1080w"
              }
              sizes={"(max-width: 760px) 100vw, (max-width: 1100px) 66vw, 33vw"}
              width={"1080"}
              height={"1410"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "Secondary reception at SO/ Uptown Tower with bespoke sofas, armchairs and tables by Calibro"
              }
            />
          </div>
          <div className={"cap num tw:tabular-nums"}>
            <span className={"n idx"}>{"→"}</span>
            <h3>{"SO/ Uptown Tower"}</h3>
            <div className={"r lbl"}>
              <span>{"Uptown Dubai · Hotel reception · 314.6 m²"}</span>
              <span className={"credit"}>{"Furniture package Calibro"}</span>
            </div>
          </div>
        </a>
      </section>
    </>
  );
}

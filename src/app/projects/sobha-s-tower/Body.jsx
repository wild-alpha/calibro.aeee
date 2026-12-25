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
                "FF+D Architects designed the penthouse with furniture at architectural scale: sculptural armchairs, deep seating and tables proportioned to double-height rooms. Nothing could be bought at that scale, so the whole collection was drawn and had to be made."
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
                "Calibro engineered and produced the package. The design is FF+D Architects'; the shop drawings, samples, production in audited UAE partner workshops, quality control, delivery and installation are Calibro's."
              }
            </p>
            <ul>
              <li>
                {
                  "Lounge: sculptural armchairs and seating around the fireplace wall"
                }
              </li>
              <li>
                {"Living and dining furniture to the designer's drawings"}
              </li>
              <li>{"Private rooms: beds, headboards and casegoods"}</li>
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
                src={"/img/sobha-a01.webp"}
                srcSet={
                  "/img/w400/sobha-a01.webp 400w, /img/w800/sobha-a01.webp 800w, /img/sobha-a01.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Living room of the Sobha S Tower penthouse with velvet armchairs, the dining beyond and the skyline through the glass"
                }
              />
            </div>
            <figcaption>{"Living room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/sobha-a02.webp"}
                srcSet={
                  "/img/w400/sobha-a02.webp 400w, /img/w800/sobha-a02.webp 800w, /img/sobha-a02.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Sobha S Tower living room with sofas and round black coffee tables"
                }
              />
            </div>
            <figcaption>{"Sofas and coffee tables."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/sobha-a04.webp"}
                srcSet={
                  "/img/w400/sobha-a04.webp 400w, /img/w800/sobha-a04.webp 800w, /img/sobha-a04.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining area of the Sobha S Tower penthouse under sculptural pendant lights, with a curved velvet sofa"
                }
              />
            </div>
            <figcaption>{"Dining area."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/sobha-a05.webp"}
                srcSet={
                  "/img/w400/sobha-a05.webp 400w, /img/w800/sobha-a05.webp 800w, /img/sobha-a05.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Sobha S Tower living room with a white sofa, a velvet armchair and a dark coffee table"
                }
              />
            </div>
            <figcaption>{"Living room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/sobha-a06.webp"}
                srcSet={
                  "/img/w400/sobha-a06.webp 400w, /img/w800/sobha-a06.webp 800w, /img/sobha-a06.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Sobha S Tower living room with a sofa, lounge chairs and the window"
                }
              />
            </div>
            <figcaption>{"Living room, towards the window."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/sobha-a07.webp"}
                srcSet={
                  "/img/w400/sobha-a07.webp 400w, /img/w800/sobha-a07.webp 800w, /img/sobha-a07.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dining room of the Sobha S Tower penthouse with pendant lights and chairs with patterned cushions"
                }
              />
            </div>
            <figcaption>{"Dining room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/sobha-a08.webp"}
                srcSet={
                  "/img/w400/sobha-a08.webp 400w, /img/w800/sobha-a08.webp 800w, /img/sobha-a08.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Sobha S Tower living room: a grey sofa, dark coffee tables and a marble wall"
                }
              />
            </div>
            <figcaption>{"Grey sofa and marble wall."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/sobha-a09.webp"}
                srcSet={
                  "/img/w400/sobha-a09.webp 400w, /img/w800/sobha-a09.webp 800w, /img/sobha-a09.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom of the Sobha S Tower penthouse with teal walls, a bed, a bench and pendant lights"
                }
              />
            </div>
            <figcaption>{"Bedroom."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/sobha-a10.webp"}
                srcSet={
                  "/img/w400/sobha-a10.webp 400w, /img/w800/sobha-a10.webp 800w, /img/sobha-a10.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Dressing room of the Sobha S Tower penthouse with mirrored wardrobes and a green upholstered pouf"
                }
              />
            </div>
            <figcaption>{"Dressing room."}</figcaption>
          </figure>
          <figure className={"third"}>
            <div className={"ph"}>
              <img
                src={"/img/sobha-a11.webp"}
                srcSet={
                  "/img/w400/sobha-a11.webp 400w, /img/w800/sobha-a11.webp 800w, /img/sobha-a11.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 47vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Bedroom at Sobha S Tower with a timber wall, the television and a teal wall behind the bed"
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
                "As on every Calibro project, each piece was detailed in a shop drawing for FF+D Architects' approval, sampled in the specified finishes, produced in audited UAE partner workshops and checked against the approved drawing before delivery to the tower. The photograph shows the sculptural armchairs and tables of the lounge beside the bronze-clad fireplace wall."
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
              <dd>{"FF+D Architects"}</dd>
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
                <a className={"caps-link"} href={"/ffe"}>
                  {"Contract FF&E"}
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
        <a
          className={"chapter portrait"}
          href={"/projects/dubai-hills-fairways"}
        >
          <div className={"ph"} style={{ maxWidth: "1080px" }}>
            <img
              src={"/img/dubaihills-living.webp"}
              srcSet={
                "/img/w400/dubaihills-living.webp 400w, /img/w800/dubaihills-living.webp 800w, /img/dubaihills-living.webp 1080w"
              }
              sizes={"(max-width: 760px) 100vw, (max-width: 1100px) 66vw, 33vw"}
              width={"1080"}
              height={"1406"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "Double-height living room of a villa at Dubai Hills Fairways with bespoke sofas and a marble feature wall"
              }
            />
          </div>
          <div className={"cap num tw:tabular-nums"}>
            <span className={"n idx"}>{"→"}</span>
            <h3>{"Dubai Hills Fairways"}</h3>
            <div className={"r lbl"}>
              <span>{"Dubai Hills Estate · Villa · 1,502 m²"}</span>
              <span className={"credit"}>{"Interior design Jadex Studio"}</span>
            </div>
          </div>
        </a>
      </section>
    </>
  );
}

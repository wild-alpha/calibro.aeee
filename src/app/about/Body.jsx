export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"what-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"what-h"} data-idx={"( 01 )"}>
            {"What we do"}
          </h2>
          <div className={"bodycol prose"}>
            <p className={"answer"} style={{ marginBottom: "1.2em" }}>
              {
                "Architects and interior designers draw interiors that cannot be bought from a catalogue. Calibro exists to build those drawings as they were imagined: the sofa at the proportion the room needs, the wardrobe to the millimetre of the wall, the reception desk as the architect detailed it."
              }
            </p>
            <p>
              {"Five capabilities sit under one contract: "}
              <a className={"link"} href={"/bespoke-furniture"}>
                {"bespoke furniture"}
              </a>
              {", "}
              <a className={"link"} href={"/joinery"}>
                {"joinery"}
              </a>
              {", "}
              <a className={"link"} href={"/ffe"}>
                {"contract FF&E"}
              </a>
              {" supply and procurement, "}
              <a className={"link"} href={"/value-engineering"}>
                {"value engineering"}
              </a>
              {", and "}
              <a className={"link"} href={"/delivery-installation"}>
                {"delivery, installation and aftercare"}
              </a>
              {
                ". The projects so far are private residences and penthouses, a workplace and a hotel reception in Dubai, each credited to its designer."
              }
            </p>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"who-h"}
      >
        <div className={"blk"}>
          <figure className={"s1 person"}>
            <div className={"ph"} style={{ maxWidth: "760px" }}>
              <img
                src={"/img/founder-portrait.webp"}
                srcSet={
                  "/img/w400/founder-portrait.webp 400w, /img/founder-portrait.webp 760w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"760"}
                height={"1067"}
                loading={"eager"}
                fetchPriority={"high"}
                decoding={"async"}
                alt={
                  "Black-and-white studio portrait of Abdulrahman Hassan, architect, Design & Project Development at Calibro, in a black polo shirt with his arms crossed, cut out on white"
                }
              />
            </div>
            <figcaption className={"sheet-cap"}>
              <div className={"a"}>{"Abdulrahman Hassan"}</div>
              <div className={"b"}>
                {"Architect | Design & Project Development"}
              </div>
            </figcaption>
          </figure>
          <div className={"txt s2"}>
            <span className={"lbl"}>
              <b>{"( 02 )"}</b>
              {"The architect"}
            </span>
            <h2 className={"title"} id={"who-h"}>
              {"Abdulrahman Hassan"}
            </h2>
            <p>
              {
                "Architect, responsible for design and project development at Calibro. Design and project development is where a designer's drawings are turned into shop drawings, samples, production and handover."
              }
            </p>
            <a className={"link"} href={"/contact"}>
              {"Start a project"}
            </a>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"how-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"how-h"} data-idx={"( 03 )"}>
            {"How we work"}
          </h2>
          <div className={"bodycol prose"}>
            <p>
              {
                "The drawing is the contract. Every piece is detailed in a shop drawing and returned for approval; finishes are sampled and critical pieces prototyped; production stops at six hold points for inspection; each piece is scored out of 100 and released at 90 or above; installation ends with a closed snag list. Value engineering changes what does not show, never what the client sees, and every change needs the designer's written approval. "
              }
              <a className={"link"} href={"/process"}>
                {"The six steps, in detail"}
              </a>
              {"."}
            </p>
          </div>
        </div>
      </section>
      <section className={"dark sec tw:py-(--sec)"} aria-labelledby={"where-h"}>
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 04 )"}</b>
                </span>
                <h2 className={"title"} id={"where-h"}>
                  {"Where it is made"}
                </h2>
              </div>
              <div className={"s1 soft tw:text-(color:--fg-2)"}>
                {"Calibro does not own a factory, and says so."}
              </div>
            </div>
          </div>
          <div className={"grid tw:grid cols"}>
            <div className={"prose wide-8"}>
              <p className={"answer"} style={{ marginBottom: "1.2em" }}>
                {
                  "Production is placed with audited partner workshops in the UAE, chosen for each project's materials, scale and programme: joinery, upholstery, metalwork, stone and finishing. Calibro owns the shop drawings, the supervision, the hold-point inspections and the release decision, and remains the single point of responsibility from the first drawing to aftercare."
                }
              </p>
              <p className={"small"}>
                <a className={"link"} href={"/production"}>
                  {"Production and quality control"}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"name-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"name-h"} data-idx={"( 05 )"}>
            {"The name"}
          </h2>
          <div className={"bodycol prose"}>
            <p>
              <em>{"Calibro"}</em>
              {
                " is Italian for a caliper, the instrument that measures a piece against its drawing. It is also the word for calibre. Both say what the studio is for: the built piece should match the drawing, exactly. Hence the line under the name, "
              }
              <strong>{"Exactly as drawn."}</strong>
            </p>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"visit-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"visit-h"} data-idx={"( 06 )"}>
            {"Studio and contact"}
          </h2>
          <div className={"bodycol"}>
            <dl className={"facts two num tw:tabular-nums"}>
              <div>
                <dt>{"Address"}</dt>
                <dd>
                  {
                    "47 Street, Jebel Ali Industrial Area, Dubai, United Arab Emirates. By appointment."
                  }
                </dd>
              </div>
              <div>
                <dt>{"Contact"}</dt>
                <dd>
                  <a className={"link"} href={"tel:+971586045588"}>
                    {"+971 58 604 5588"}
                  </a>
                  <br />
                  <a className={"link"} href={"mailto:info@calibro.ae"}>
                    {"info@calibro.ae"}
                  </a>
                  <br />
                  <a className={"link"} href={"https://wa.me/971586045588"}>
                    {"WhatsApp"}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{"Legal entity"}</dt>
                <dd>
                  {
                    "Calibro Furniture Trading FZE, Ajman Free Zone, trade licence 53390"
                  }
                </dd>
              </div>
              <div>
                <dt>{"Clients"}</dt>
                <dd>
                  <a className={"link"} href={"/workspace"}>
                    {"Calibro Workspace"}
                  </a>
                  {": register, upload documents and book a call"}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"why-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"why-h"} data-idx={"( 01 )"}>
            {"Why partner workshops"}
          </h2>
          <div className={"bodycol prose"}>
            <p className={"answer"} style={{ marginBottom: "1.2em" }}>
              {
                "No single workshop is the best at everything. A penthouse package needs upholstery, veneered casegoods, stone, metalwork and lacquer finishing at the same standard. Calibro places each scope with the workshop best equipped for it, and keeps the engineering, the supervision, the inspection and the responsibility in one place."
              }
            </p>
            <p>
              {
                "It also means Calibro's capacity follows the project rather than the other way round: a single feature piece and a hundred-piece package are produced in the right place for each, without a factory floor that has to be kept busy."
              }
            </p>
          </div>
        </div>
      </section>
      <section className={"dark sec tw:py-(--sec)"} aria-labelledby={"audit-h"}>
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 02 )"}</b>
                </span>
                <h2 className={"title"} id={"audit-h"}>
                  {"How a workshop is audited"}
                </h2>
              </div>
              <div className={"s1 soft tw:text-(color:--fg-2)"}>
                {"Partners are not named publicly."}
              </div>
            </div>
          </div>
          <dl className={"facts"}>
            <div>
              <dt>{"Capability"}</dt>
              <dd>
                {
                  "Machinery, capacity and the skills for the scope: veneer pressing, CNC and hand joinery, upholstery, metal fabrication, stone, spray finishing."
                }
              </dd>
            </div>
            <div>
              <dt>{"Materials"}</dt>
              <dd>
                {
                  "Sourcing, storage and conditioning of timber, veneers, foams, fabrics and finishes, with traceability to the approved samples."
                }
              </dd>
            </div>
            <div>
              <dt>{"Quality and records"}</dt>
              <dd>
                {
                  "Documented procedures, inspection records and corrective actions, and the willingness to work to Calibro's hold points."
                }
              </dd>
            </div>
            <div>
              <dt>{"Reliability and safety"}</dt>
              <dd>
                {"Programme performance, and health and safety on the floor."}
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"qc-h"}
      >
        <div className={"full"}>
          <div className={"head-row"}>
            <div className={"s2"}>
              <span className={"lbl"}>
                <b>{"( 03 )"}</b>
              </span>
              <h2 className={"title"} id={"qc-h"}>
                {"Quality control at six hold points"}
              </h2>
            </div>
            <div className={"s1 soft tw:text-(color:--fg-2)"}>
              {
                "Production stops at each hold point until the inspection is passed."
              }
            </div>
          </div>
        </div>
        <div className={"track"}>
          <ol className={"steps"}>
            <li>
              <span className={"idx"}>{"01"}</span>
              <h3>{"Shop drawings"}</h3>
              <p>{"Approved by the designer before anything is cut."}</p>
            </li>
            <li>
              <span className={"idx"}>{"02"}</span>
              <h3>{"Samples"}</h3>
              <p>{"Finishes approved against the specified references."}</p>
            </li>
            <li>
              <span className={"idx"}>{"03"}</span>
              <h3>{"First-off"}</h3>
              <p>
                {
                  "A prototype or first piece reviewed against the drawing before the order runs."
                }
              </p>
            </li>
            <li>
              <span className={"idx"}>{"04"}</span>
              <h3>{"In production"}</h3>
              <p>
                {"Construction and finish checked at the workshop by Calibro."}
              </p>
            </li>
            <li>
              <span className={"idx"}>{"05"}</span>
              <h3>{"Pre-delivery release"}</h3>
              <p>
                {
                  "Each piece scored out of 100; released at 90 or above, otherwise corrected and re-inspected."
                }
              </p>
            </li>
            <li>
              <span className={"idx"}>{"06"}</span>
              <h3>{"Installation"}</h3>
              <p>{"Checked in place, snag list closed at handover."}</p>
            </li>
          </ol>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"faq-h"}
      >
        <hr
          className={"rule"}
          style={{ marginBottom: "clamp(24px,3vw,40px)" }}
        />
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"faq-h"} data-idx={"( 04 )"}>
            {"Questions about production"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>{"Why doesn't Calibro own a factory?"}</summary>
              <p>
                {
                  "Because no single workshop is the best at everything. A penthouse package needs upholstery, veneered casegoods, stone, metalwork and lacquer finishing at the same standard; Calibro places each scope with the audited partner workshop best equipped for it, and keeps the engineering, supervision, inspection and responsibility in one place."
                }
              </p>
            </details>
            <details>
              <summary>{"How is a partner workshop audited?"}</summary>
              <p>
                {
                  "Against Calibro's criteria for machinery and capacity, materials handling and storage, finishing facilities, quality procedures and records, health and safety, and programme reliability."
                }
              </p>
            </details>
            <details>
              <summary>{"Who inspects the work?"}</summary>
              <p>
                {
                  "Calibro, at six hold points: approved shop drawings, approved samples, the first-off or prototype, in-production checks, the pre-delivery release and the installation snag list. Each piece is scored out of 100 at release and leaves the workshop only at 90 or above."
                }
              </p>
            </details>
            <details>
              <summary>{"Can a client visit the workshop?"}</summary>
              <p>
                {
                  "Yes, by arrangement, for prototype reviews and in-production inspections. Calibro accompanies every visit."
                }
              </p>
            </details>
          </div>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {"Related: "}
            <a className={"link"} href={"/process"}>
              {"Process"}
            </a>
            {" · "}
            <a className={"link"} href={"/about"}>
              {"The studio"}
            </a>
          </span>
          <a className={"link"} href={"/projects"}>
            {"See the projects"}
          </a>
        </div>
      </section>
    </>
  );
}

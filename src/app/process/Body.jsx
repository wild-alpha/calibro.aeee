export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"steps-h"}
      >
        <h2 className={"sr"} id={"steps-h"}>
          {"The six steps"}
        </h2>
        <ol className={"steps detail"}>
          <li>
            <span className={"idx"}>{"01"}</span>
            <div>
              <h3>{"Drawings review"}</h3>
              <p className={"signoff"}>
                {
                  "Sign-off: the brief, the scope and the open questions, agreed in writing."
                }
              </p>
            </div>
            <p>
              {
                "We read your drawings, specification and BOQ as a maker reads them: joints, tolerances, finishes, access and sequence. Questions are raised at this stage, before they turn into variations on site. The scope is confirmed piece by piece, and the quotation is itemised against your schedule."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"02"}</span>
            <div>
              <h3>{"Shop drawings"}</h3>
              <p className={"signoff"}>
                {"Sign-off: approved shop drawings for every piece."}
              </p>
            </div>
            <p>
              {
                "Each piece is detailed for production: construction, substrates, hardware, fixings, wiring and the finish schedule, with every dimension checked against the site survey. The drawings come back to you for approval. Nothing is cut before they are signed."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"03"}</span>
            <div>
              <h3>{"Samples and prototypes"}</h3>
              <p className={"signoff"}>
                {
                  "Sign-off: approved finish samples and, for critical pieces, an approved prototype."
                }
              </p>
            </div>
            <p>
              {
                "Veneers, stains, lacquers, stone, metals, fabrics and leathers are sampled in the specified references, or in a matched alternative proposed for your approval. Critical pieces get a first-off or prototype, reviewed against the shop drawing before the order is released to production."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"04"}</span>
            <div>
              <h3>{"Production"}</h3>
              <p className={"signoff"}>
                {"Sign-off: in-production hold-point inspections by Calibro."}
              </p>
            </div>
            <p>
              {
                "Production is placed with an audited UAE partner workshop chosen for the materials and the scale of the package, and runs under Calibro's supervision to the approved drawings and samples. Calibro does not own a factory; it owns the drawings, the programme and the inspections."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"05"}</span>
            <div>
              <h3>{"Quality control"}</h3>
              <p className={"signoff"}>
                {
                  "Sign-off: the pre-delivery release, scored against the approved drawing."
                }
              </p>
            </div>
            <p>
              {
                "Before anything leaves the workshop it is checked against the approved shop drawing and samples: dimensions, construction, finish, hardware and function. Each piece is scored out of 100 and released at 90 or above; anything below is corrected and inspected again."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"06"}</span>
            <div>
              <h3>{"Installation and handover"}</h3>
              <p className={"signoff"}>
                {
                  "Sign-off: the snag list closed, the handover documents issued."
                }
              </p>
            </div>
            <p>
              {
                "Pieces are delivered to site, installed and levelled by Calibro's team, coordinated with the contractor's programme. The snag list is walked with you and closed before handover, and aftercare follows once the space is in use."
              }
            </p>
          </li>
        </ol>
      </section>
      <section className={"dark sec tw:py-(--sec)"} aria-labelledby={"need-h"}>
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 01 )"}</b>
                </span>
                <h2 className={"title"} id={"need-h"}>
                  {"What we need from you"}
                </h2>
              </div>
              <div className={"s1 soft tw:text-(color:--fg-2)"}>
                {
                  "An early sketch is enough to start. The more complete the package, the faster the quotation."
                }
              </div>
            </div>
          </div>
          <dl className={"facts"}>
            <div>
              <dt>{"Drawings"}</dt>
              <dd>
                {
                  "Plans, elevations and sections of each piece, or a dimensioned reference image"
                }
              </dd>
            </div>
            <div>
              <dt>{"Specification"}</dt>
              <dd>
                {
                  "A finishes schedule: timber, veneer, stone, metal, fabric and leather references"
                }
              </dd>
            </div>
            <div>
              <dt>{"Quantities and programme"}</dt>
              <dd>
                {"How many of each piece, the site, and the dates that matter"}
              </dd>
            </div>
            <div>
              <dt>{"BOQ"}</dt>
              <dd>{"If one exists; itemised pricing follows your schedule"}</dd>
            </div>
          </dl>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"faq-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"faq-h"} data-idx={"( 02 )"}>
            {"Questions about the process"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>
                {"How long does a bespoke furniture project take?"}
              </summary>
              <p>
                {
                  "The lead time depends on the size of the package, the materials and the approvals. The programme is agreed at order, with the hold points marked, and tracked against the approvals as the project runs. Ask for a programme with your quotation."
                }
              </p>
            </details>
            <details>
              <summary>{"Can the design change after the order?"}</summary>
              <p>
                {
                  "Yes, before the relevant hold point. A change is priced and programmed, and made only once the designer has approved it in writing. Nothing is substituted without that approval."
                }
              </p>
            </details>
            <details>
              <summary>{"What is a hold point?"}</summary>
              <p>
                {
                  "A stage at which production stops until an inspection is passed or a sign-off is given: approved shop drawings, approved samples, a first-off or prototype, in-production checks, the pre-delivery release and the installation snag list."
                }
              </p>
            </details>
            <details>
              <summary>{"Who installs the furniture?"}</summary>
              <p>
                {
                  "Calibro's installation team, coordinated with the main contractor or the client's site team, with a snag list closed at handover."
                }
              </p>
            </details>
          </div>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {"Related: "}
            <a className={"link"} href={"/production"}>
              {"Production and quality control"}
            </a>
            {" · "}
            <a className={"link"} href={"/for/interior-designers"}>
              {"Working with Calibro"}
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

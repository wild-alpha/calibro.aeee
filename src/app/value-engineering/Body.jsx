export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"where-h"}
      >
        <div className={"full"}>
          <div className={"head-row"}>
            <div className={"s2"}>
              <span className={"lbl"}>
                <b>{"( 01 )"}</b>
              </span>
              <h2 className={"title"} id={"where-h"}>
                {"Where the cost is engineered, and where it never is"}
              </h2>
            </div>
            <div className={"s1 soft tw:text-(color:--fg-2)"}>
              {"The same drawing, built for less. Not a different drawing."}
            </div>
          </div>
        </div>
        <div className={"grid tw:grid cols"}>
          <div className={"prose half-a"}>
            <h3 className={"h3"}>{"Where it is"}</h3>
            <ul>
              <li>
                <strong>{"Substrates:"}</strong>
                {
                  " the board under a veneer or lacquer, chosen for the duty rather than by habit"
                }
              </li>
              <li>
                <strong>{"Construction:"}</strong>
                {
                  " frames, joints and internal structure that reach the same strength with less material or labour"
                }
              </li>
              <li>
                <strong>{"Hardware:"}</strong>
                {
                  " hinges, runners, mechanisms and fixings of equal performance from a different maker"
                }
              </li>
              <li>
                <strong>{"Yield:"}</strong>
                {
                  " how veneers, fabrics, leathers and stone are cut from the sheet, hide or slab"
                }
              </li>
              <li>
                <strong>{"Logistics:"}</strong>
                {
                  " knock-down versus assembled delivery, packing, sequencing and the number of site visits"
                }
              </li>
            </ul>
          </div>
          <div className={"prose half-b"}>
            <h3 className={"h3"}>{"Where it never is"}</h3>
            <ul>
              <li>
                {
                  "The visible finish: the veneer species, the stone, the fabric, the leather, the colour"
                }
              </li>
              <li>{"The proportions and dimensions the designer drew"}</li>
              <li>
                {
                  "The details the client sees and touches: edges, reveals, stitching, hardware faces"
                }
              </li>
              <li>
                {
                  "Performance the project requires: fire ratings, load, durability, warranty"
                }
              </li>
              <li>{"Anything not approved in writing by the designer"}</li>
            </ul>
          </div>
        </div>
      </section>
      <section className={"dark sec tw:py-(--sec)"} aria-labelledby={"reg-h"}>
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 02 )"}</b>
                </span>
                <h2 className={"title"} id={"reg-h"}>
                  {"The value-engineering register"}
                </h2>
              </div>
              <div className={"s1 soft tw:text-(color:--fg-2)"}>
                {"Every proposal written down, with its saving and its effect."}
              </div>
            </div>
          </div>
          <div className={"track"} style={{ borderTopColor: "var(--rule)" }}>
            <ol className={"steps four"}>
              <li>
                <span className={"idx"}>{"01"}</span>
                <h3>{"Read"}</h3>
                <p>
                  {
                    "At the drawings review, each piece is read for cost drivers: material, construction, hardware, finish and logistics."
                  }
                </p>
              </li>
              <li>
                <span className={"idx"}>{"02"}</span>
                <h3>{"Propose"}</h3>
                <p>
                  {
                    "Each proposed change is listed with the drawing reference, the saving, the effect on programme and what, if anything, changes visibly. Usually nothing."
                  }
                </p>
              </li>
              <li>
                <span className={"idx"}>{"03"}</span>
                <h3>{"Approve"}</h3>
                <p>
                  {
                    "The designer and client accept or decline line by line. Declined lines stay in the register as a record."
                  }
                </p>
              </li>
              <li>
                <span className={"idx"}>{"04"}</span>
                <h3>{"Build"}</h3>
                <p>
                  {
                    "Accepted changes go into the shop drawings and samples, and are inspected at the same hold points as everything else."
                  }
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"ex-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"ex-h"} data-idx={"( 03 )"}>
            {"Examples"}
          </h2>
          <div className={"bodycol prose"}>
            <p className={"answer"} style={{ marginBottom: "1.2em" }}>
              {
                "Worked examples from Calibro projects, with the figures, are shared with specifiers on request and will be published here once the clients concerned have agreed."
              }
            </p>
            <p className={"small"}>
              <a className={"link"} href={"/contact"}>
                {"Ask for the examples"}
              </a>
            </p>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"faq-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"faq-h"} data-idx={"( 04 )"}>
            {"Questions about value engineering"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>
                {"What is value engineering in furniture and FF&E?"}
              </summary>
              <p>
                {
                  "Finding a way to build the same design for less, or faster, by changing how a piece is made rather than how it looks: the substrate under a veneer, the construction of a frame, the hardware, how material is cut from a sheet, how pieces are packed and delivered."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Will value engineering change the look of the design?"}
              </summary>
              <p>
                {
                  "Not at Calibro. The visible design, the finishes and the proportions stay as drawn. Changes are confined to what the client cannot see or touch, and each one is submitted to the designer for written approval before it is made."
                }
              </p>
            </details>
            <details>
              <summary>{"When should value engineering happen?"}</summary>
              <p>
                {
                  "At the drawings review, before the quotation is fixed. A value-engineering register issued with the quotation lists each proposed change, its saving and its effect, so the designer and client decide with the numbers in front of them."
                }
              </p>
            </details>
          </div>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {"Related: "}
            <a className={"link"} href={"/bespoke-furniture"}>
              {"Bespoke furniture"}
            </a>
            {" · "}
            <a className={"link"} href={"/ffe"}>
              {"Contract FF&E"}
            </a>
            {" · "}
            <a className={"link"} href={"/process"}>
              {"Process"}
            </a>
          </span>
          <a className={"link"} href={"/for/interior-designers"}>
            {"Working with Calibro"}
          </a>
        </div>
      </section>
    </>
  );
}

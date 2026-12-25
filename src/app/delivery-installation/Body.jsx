export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"steps-h"}
      >
        <h2 className={"sr"} id={"steps-h"}>
          {"Delivery, installation and aftercare"}
        </h2>
        <ol className={"steps detail"}>
          <li>
            <span className={"idx"}>{"01"}</span>
            <div>
              <h3>{"Site readiness"}</h3>
              <p className={"signoff"}>
                {"Confirmed before anything leaves the workshop."}
              </p>
            </div>
            <p>
              {
                "Finished floors, walls and ceilings in the rooms concerned, services in place where joinery connects to them, clear access and a protected route from the loading point. Calibro checks readiness with the site team and advises on sequencing with the other trades."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"02"}</span>
            <div>
              <h3>{"Delivery"}</h3>
              <p className={"signoff"}>
                {"Released pieces, protected, delivered in sequence."}
              </p>
            </div>
            <p>
              {
                "Pieces released at quality control are wrapped and crated for the route, delivered to the programme and brought to the room in the order the installation needs. Procured items in an FF&E package travel with them."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"03"}</span>
            <div>
              <h3>{"Installation"}</h3>
              <p className={"signoff"}>
                {"Positioned, fixed, levelled and scribed by Calibro's team."}
              </p>
            </div>
            <p>
              {
                "Loose furniture is positioned to the layout; fixed joinery is fitted, scribed to the walls and connected to services; hardware and mechanisms are adjusted and tested. The team coordinates with the main contractor or the client's site team throughout."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"04"}</span>
            <div>
              <h3>{"Snagging and handover"}</h3>
              <p className={"signoff"}>
                {"The snag list walked with you and closed."}
              </p>
            </div>
            <p>
              {
                "Every piece is checked in place against the approved drawing. The snag list is walked with the designer or client, closed, and the handover documents issued: finish references and care guidance."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"05"}</span>
            <div>
              <h3>{"Aftercare"}</h3>
              <p className={"signoff"}>
                {"One contact, for as long as the space is in use."}
              </p>
            </div>
            <p>
              {
                "Care guidance for each finish, and a single point of contact for adjustments, repairs and re-upholstery once the interior is occupied. Warranty terms are confirmed for each project in the contract."
              }
            </p>
          </li>
        </ol>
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
          <h2 className={"lbl"} id={"faq-h"} data-idx={"( 01 )"}>
            {"Questions about installation"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>{"Do you install the furniture yourselves?"}</summary>
              <p>
                {
                  "Yes. Calibro's installation team delivers, positions, fixes and levels every piece, coordinated with the main contractor or the client's site team, and walks the snag list with you before handover."
                }
              </p>
            </details>
            <details>
              <summary>
                {"What does the site need to be ready for installation?"}
              </summary>
              <p>
                {
                  "Finished floors, walls and ceilings in the rooms concerned, services in place where joinery connects to them, clear access for the pieces and a protected route from the loading point. Calibro confirms readiness before delivery and advises on sequencing."
                }
              </p>
            </details>
            <details>
              <summary>{"What aftercare does Calibro provide?"}</summary>
              <p>
                {
                  "Care guidance for each finish at handover, and a single point of contact for adjustments and repairs once the space is in use. Warranty terms are confirmed for each project in the contract."
                }
              </p>
            </details>
            <details>
              <summary>{"Do you deliver outside Dubai?"}</summary>
              <p>{"Across the UAE."}</p>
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
            <a className={"link"} href={"/production"}>
              {"Production"}
            </a>
            {" · "}
            <a className={"link"} href={"/ffe"}>
              {"Contract FF&E"}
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

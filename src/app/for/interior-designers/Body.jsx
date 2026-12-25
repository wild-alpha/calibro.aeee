export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"send-h"}
      >
        <div className={"grid tw:grid"}>
          <div className={"prose half-a"}>
            <h2
              className={"h-sub"}
              id={"send-h"}
              style={{ marginBottom: "20px" }}
            >
              {"What to send us"}
            </h2>
            <ul>
              <li>
                {
                  "Plans, elevations and sections of each piece, or a dimensioned reference image; DWG, PDF or both"
                }
              </li>
              <li>
                {
                  "A finishes schedule or specification with references: timber, veneer, stone, metal, fabric, leather"
                }
              </li>
              <li>{"Quantities, the programme and the site"}</li>
              <li>
                {
                  "A BOQ, if one exists; pricing follows your schedule line by line"
                }
              </li>
              <li>
                {
                  "Anything already decided with the client: budget range, fixed items, priorities"
                }
              </li>
            </ul>
          </div>
          <div className={"prose half-b"}>
            <h2 className={"h-sub"} style={{ marginBottom: "20px" }}>
              {"What comes back"}
            </h2>
            <ul>
              <li>
                {
                  "Questions first, raised before they become variations on site"
                }
              </li>
              <li>
                {
                  "An itemised quotation against your schedule, with a value-engineering register if there are proposals"
                }
              </li>
              <li>{"A programme with the hold points where you sign off"}</li>
              <li>
                {
                  "Shop drawings for every piece, for your approval before production"
                }
              </li>
              <li>
                {
                  "Physical samples of each finish and a prototype of each critical piece"
                }
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className={"dark sec tw:py-(--sec)"} aria-labelledby={"appr-h"}>
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 01 )"}</b>
                </span>
                <h2 className={"title"} id={"appr-h"}>
                  {"Approvals and changes"}
                </h2>
              </div>
              <div className={"s1 soft tw:text-(color:--fg-2)"}>
                {
                  "Nothing is cut before the shop drawing is signed. Nothing is substituted without written approval."
                }
              </div>
            </div>
          </div>
          <dl className={"facts"}>
            <div>
              <dt>{"Shop drawings"}</dt>
              <dd>
                {
                  "Issued piece by piece for your approval. Comments are incorporated and reissued until signed."
                }
              </dd>
            </div>
            <div>
              <dt>{"Samples and prototypes"}</dt>
              <dd>
                {
                  "Finishes sampled in your references; critical pieces prototyped and reviewed with you before the order runs."
                }
              </dd>
            </div>
            <div>
              <dt>{"Changes"}</dt>
              <dd>
                {
                  "Priced and programmed before they are made, and made only after your written approval, up to the relevant hold point."
                }
              </dd>
            </div>
            <div>
              <dt>{"Value engineering"}</dt>
              <dd>
                {
                  "A register of proposals with savings and effects; you accept or decline each line. "
                }
                <a className={"link"} href={"/value-engineering"}>
                  {"How it works"}
                </a>
                {"."}
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"conf-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"conf-h"} data-idx={"( 02 )"}>
            {"Confidentiality and credit"}
          </h2>
          <div className={"bodycol prose"}>
            <p className={"answer"} style={{ marginBottom: "1.2em" }}>
              {
                "Your drawings and specifications are shared only with the partner workshop producing the piece, under confidentiality. A project is published only with the client's and your consent, and the design is credited to you: on this site every project names its designer, and Calibro is credited for engineering and production."
              }
            </p>
            <p>
              {
                "Photographs of completed work are shared with you for your own portfolio where the client agrees."
              }
            </p>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"site-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"site-h"} data-idx={"( 03 )"}>
            {"Site and installation"}
          </h2>
          <div className={"bodycol prose"}>
            <p>
              {
                "Calibro surveys the site for fixed joinery, confirms readiness before delivery, installs with its own team to the contractor's programme and walks the snag list with you before handover. Aftercare follows once the interior is occupied. "
              }
              <a className={"link"} href={"/delivery-installation"}>
                {"Installation and aftercare"}
              </a>
              {"."}
            </p>
          </div>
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
            {"Questions designers ask"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>
                {"Will Calibro change my design to make it cheaper to build?"}
              </summary>
              <p>
                {
                  "No. Value engineering at Calibro changes what does not show, and every proposed change is submitted to you in a register for written approval before it is made. Declined proposals are not built."
                }
              </p>
            </details>
            <details>
              <summary>{"Who owns the shop drawings?"}</summary>
              <p>
                {
                  "The design stays yours. Calibro's shop drawings are produced for your project and submitted for your approval."
                }
              </p>
            </details>
            <details>
              <summary>{"Are my drawings kept confidential?"}</summary>
              <p>
                {
                  "Yes. Drawings and specifications are shared only with the partner workshop producing the piece, under confidentiality, and Calibro publishes a project only with the client's and designer's consent, with the design credited to you."
                }
              </p>
            </details>
            <details>
              <summary>{"Can I visit the workshop during production?"}</summary>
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
            <a className={"link"} href={"/bespoke-furniture"}>
              {"Bespoke furniture"}
            </a>
            {" · "}
            <a className={"link"} href={"/joinery"}>
              {"Joinery"}
            </a>
          </span>
          <a className={"link"} href={"/projects"}>
            {"Projects, credited to their designers"}
          </a>
        </div>
      </section>
    </>
  );
}

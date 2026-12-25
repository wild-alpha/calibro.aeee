export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"list-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"list-h"} data-idx={"( 01 )"}>
            {"First guides, in preparation"}
          </h2>
          <div className={"bodycol"}>
            <ol className={"caps"} style={{ borderTopColor: "var(--line)" }}>
              <li>
                <div className={"jrow"}>
                  <span className={"idx"}>{"01"}</span>
                  <h3 className={"h3"}>
                    {
                      "How long does hotel FF&E take in the UAE? From drawing approval to installation"
                    }
                  </h3>
                  <p className={"small soft tw:text-(color:--fg-2)"}>
                    {
                      "Lead times stage by stage, with the approvals that decide them."
                    }
                  </p>
                </div>
              </li>
              <li>
                <div className={"jrow"}>
                  <span className={"idx"}>{"02"}</span>
                  <h3 className={"h3"}>
                    {
                      "Value engineering FF&E without losing the design intent: twelve material and construction swaps"
                    }
                  </h3>
                  <p className={"small soft tw:text-(color:--fg-2)"}>
                    {"Where the cost comes out, and where it never does."}
                  </p>
                </div>
              </li>
              <li>
                <div className={"jrow"}>
                  <span className={"idx"}>{"03"}</span>
                  <h3 className={"h3"}>
                    {
                      "Bespoke or off the shelf? Furniture for hospitality projects, compared on cost, lead time and durability"
                    }
                  </h3>
                  <p className={"small soft tw:text-(color:--fg-2)"}>
                    {"When each is the right answer."}
                  </p>
                </div>
              </li>
              <li>
                <div className={"jrow"}>
                  <span className={"idx"}>{"04"}</span>
                  <h3 className={"h3"}>
                    {
                      "Shop drawings for bespoke furniture: what to send, and what comes back"
                    }
                  </h3>
                  <p className={"small soft tw:text-(color:--fg-2)"}>
                    {"A checklist for designers."}
                  </p>
                </div>
              </li>
            </ol>
            <p
              className={"small soft tw:text-(color:--fg-2)"}
              style={{ marginTop: "28px" }}
            >
              {
                "Each guide is published with its author and date once it has been checked against the proof register. Until then, the same questions are answered on the "
              }
              <a className={"link"} href={"/process"}>
                {"process"}
              </a>
              {", "}
              <a className={"link"} href={"/value-engineering"}>
                {"value engineering"}
              </a>
              {" and "}
              <a className={"link"} href={"/for/interior-designers"}>
                {"for designers"}
              </a>
              {" pages."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

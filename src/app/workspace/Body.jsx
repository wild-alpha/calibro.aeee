export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"how-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"how-h"} data-idx={"( 01 )"}>
            {"How it works"}
          </h2>
          <div className={"bodycol prose"}>
            <p>
              {
                "Create an account with your company and email, then open a request for quotation: name the project, upload the drawings and the schedule, and set the dates that matter. The studio is notified at once and replies in the Workspace and by email. When a call would help, book it from the same screen."
              }
            </p>
            <p className={"small"}>
              {"Prefer email or WhatsApp? "}
              <a className={"link"} href={"/contact"}>
                {"Send your drawings here"}
              </a>
              {
                " instead; the studio will open the project in the Workspace for you."
              }
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

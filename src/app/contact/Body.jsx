export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"form-h"}
      >
        <div className={"grid tw:grid cols"}>
          <div className={"lbl"}>
            <h2 className={"label"} id={"form-h"}>
              {"Project enquiry"}
            </h2>
            <address
              style={{
                marginTop: "28px",
                fontSize: "15px",
                lineHeight: "1.7",
                fontWeight: "400",
              }}
            >
              <a className={"link"} href={"https://wa.me/971586045588"}>
                {"WhatsApp"}
              </a>
              <br />
              <a className={"link"} href={"tel:+971586045588"}>
                {"+971 58 604 5588"}
              </a>
              <br />
              <a className={"link"} href={"mailto:info@calibro.ae"}>
                {"info@calibro.ae"}
              </a>
              <br />
              <br />
              <span className={"soft tw:text-(color:--fg-2)"}>
                {"47 Street, Jebel Ali Industrial Area"}
                <br />
                {"Dubai, United Arab Emirates"}
                <br />
                {"Studio visits by appointment"}
              </span>
              <br />
              <br />
              <a
                className={"link"}
                href={
                  "https://www.google.com/maps/search/?api=1&query=47+Street+Jebel+Ali+Industrial+Area+Dubai"
                }
                rel={"noopener"}
              >
                {"Open in Google Maps"}
              </a>
            </address>
          </div>
          <form
            className={"bodycol form"}
            method={"post"}
            action={"/api/enquiry"}
            data-enquiry={""}
            data-sending={"Sending…"}
            data-sent={
              "Thank you. Your enquiry has reached the studio; we reply by email."
            }
            data-error={
              "The form could not be sent. Please email info@calibro.ae or send the drawings on WhatsApp."
            }
            data-too-big={
              "The files are over 3 MB in total. Send the form without them, then email the drawings to info@calibro.ae."
            }
            novalidate={""}
          >
            <div className={"hp"} aria-hidden={"true"}>
              <label htmlFor={"f-web"}>{"Website"}</label>
              <input
                id={"f-web"}
                name={"website"}
                type={"text"}
                tabIndex={"-1"}
                autoComplete={"off"}
              />
            </div>
            <div className={"field"}>
              <label htmlFor={"f-name"}>{"Name"}</label>
              <input
                id={"f-name"}
                name={"name"}
                type={"text"}
                autoComplete={"name"}
                required
              />
            </div>
            <div className={"field"}>
              <label htmlFor={"f-company"}>{"Company or practice"}</label>
              <input
                id={"f-company"}
                name={"company"}
                type={"text"}
                autoComplete={"organization"}
              />
            </div>
            <div className={"field"}>
              <label htmlFor={"f-email"}>{"Email"}</label>
              <input
                id={"f-email"}
                name={"email"}
                type={"email"}
                autoComplete={"email"}
                required
              />
            </div>
            <div className={"field"}>
              <label htmlFor={"f-phone"}>{"Phone or WhatsApp"}</label>
              <input
                id={"f-phone"}
                name={"phone"}
                type={"tel"}
                autoComplete={"tel"}
                inputMode={"tel"}
              />
            </div>
            <div className={"field"}>
              <label htmlFor={"f-role"}>{"You are"}</label>
              <select id={"f-role"} name={"role"}>
                <option value={""}>{"Choose one"}</option>
                <option>{"Interior designer or architect"}</option>
                <option>{"Fit-out contractor"}</option>
                <option>{"Developer or hotel team"}</option>
                <option>{"Private client"}</option>
                <option>{"Other"}</option>
              </select>
            </div>
            <div className={"field"}>
              <label htmlFor={"f-project"}>{"Project and location"}</label>
              <input
                id={"f-project"}
                name={"project"}
                type={"text"}
                placeholder={"Penthouse, Downtown Dubai"}
              />
            </div>
            <div className={"field full"}>
              <label htmlFor={"f-msg"}>{"What you need"}</label>
              <textarea
                id={"f-msg"}
                name={"message"}
                rows={"5"}
                placeholder={
                  "Scope, programme, the pieces or rooms, anything that helps us read the drawings"
                }
              ></textarea>
            </div>
            <div className={"field full file"}>
              <label htmlFor={"f-files"}>{"Drawings and documents"}</label>
              <input
                id={"f-files"}
                name={"files"}
                type={"file"}
                multiple
                accept={".pdf,.dwg,.dxf,.xlsx,.xls,.zip,.jpg,.jpeg,.png"}
              />
              <span className={"hint"}>
                {
                  "PDF, DWG, DXF, Excel, images or a ZIP, up to 3 MB in total here. Larger sets: email info@calibro.ae or send them on WhatsApp. Your drawings stay confidential."
                }
              </span>
            </div>
            <div className={"field full"}>
              <p className={"form-note"}>
                {"By sending this form you agree to the "}
                <a className={"link"} href={"/privacy-policy"}>
                  {"privacy policy"}
                </a>
                {". Calibro uses your details only to reply to this enquiry."}
              </p>
            </div>
            <div
              className={
                "field full actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
              }
            >
              <button className={"btn"} type={"submit"}>
                {"Send your drawings"}
              </button>
              <p
                className={"form-status"}
                role={"status"}
                aria-live={"polite"}
              ></p>
            </div>
          </form>
        </div>
      </section>
      <section className={"dark sec tw:py-(--sec)"} aria-labelledby={"next-h"}>
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 01 )"}</b>
                </span>
                <h2 className={"title"} id={"next-h"}>
                  {"What happens next"}
                </h2>
              </div>
              <div className={"s1 soft tw:text-(color:--fg-2)"}>
                {"Three steps before anything is made."}
              </div>
            </div>
          </div>
          <div className={"track"} style={{ borderTopColor: "var(--rule)" }}>
            <ol className={"steps three"}>
              <li>
                <span className={"idx"}>{"01"}</span>
                <h3>{"We read the drawings"}</h3>
                <p>
                  {
                    "You get our questions first: the points a maker needs settled before pricing."
                  }
                </p>
              </li>
              <li>
                <span className={"idx"}>{"02"}</span>
                <h3>{"Approach and itemised quotation"}</h3>
                <p>
                  {
                    "Pricing follows your schedule line by line, with a programme and the hold points marked."
                  }
                </p>
              </li>
              <li>
                <span className={"idx"}>{"03"}</span>
                <h3>{"Shop drawings and samples"}</h3>
                <p>
                  {
                    "Once appointed, every piece is detailed and sampled for your approval before production starts."
                  }
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}

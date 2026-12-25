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
              {"طلب مشروع"}
            </h2>
            <address
              style={{
                marginTop: "28px",
                fontSize: "15px",
                lineHeight: "1.9",
                fontWeight: "400",
              }}
            >
              <a className={"link"} href={"https://wa.me/971586045588"}>
                {"واتساب"}
              </a>
              <br />
              <a className={"link"} href={"tel:+971586045588"} dir={"ltr"}>
                {"+971 58 604 5588"}
              </a>
              <br />
              <a className={"link"} href={"mailto:info@calibro.ae"}>
                {"info@calibro.ae"}
              </a>
              <br />
              <br />
              <span className={"soft tw:text-(color:--fg-2)"}>
                {"شارع 47، منطقة جبل علي الصناعية"}
                <br />
                {"دبي، الإمارات العربية المتحدة"}
                <br />
                {"زيارة الاستوديو بموعد مسبق"}
              </span>
            </address>
          </div>
          <form
            className={"bodycol form"}
            method={"post"}
            action={"/api/enquiry"}
            data-enquiry={""}
            data-sending={"جارٍ الإرسال…"}
            data-sent={
              "شكراً لكم. وصل طلبكم إلى الاستوديو، وسنردّ بالبريد الإلكتروني."
            }
            data-error={
              "تعذّر إرسال النموذج. يُرجى مراسلتنا على info@calibro.ae أو إرسال الرسومات عبر واتساب."
            }
            data-too-big={
              "حجم الملفات يتجاوز 3 ميغابايت. أرسلوا النموذج من دونها، ثم أرسلوا الرسومات إلى info@calibro.ae."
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
              <label htmlFor={"f-name"}>{"الاسم"}</label>
              <input
                id={"f-name"}
                name={"name"}
                type={"text"}
                autoComplete={"name"}
                required
              />
            </div>
            <div className={"field"}>
              <label htmlFor={"f-company"}>{"الشركة أو المكتب"}</label>
              <input
                id={"f-company"}
                name={"company"}
                type={"text"}
                autoComplete={"organization"}
              />
            </div>
            <div className={"field"}>
              <label htmlFor={"f-email"}>{"البريد الإلكتروني"}</label>
              <input
                id={"f-email"}
                name={"email"}
                type={"email"}
                autoComplete={"email"}
                required
                dir={"ltr"}
              />
            </div>
            <div className={"field"}>
              <label htmlFor={"f-phone"}>{"الهاتف أو واتساب"}</label>
              <input
                id={"f-phone"}
                name={"phone"}
                type={"tel"}
                autoComplete={"tel"}
                inputMode={"tel"}
                dir={"ltr"}
              />
            </div>
            <div className={"field"}>
              <label htmlFor={"f-role"}>{"أنت"}</label>
              <select id={"f-role"} name={"role"}>
                <option value={""}>{"اختر"}</option>
                <option>{"مصمم ديكور أو مهندس معماري"}</option>
                <option>{"مقاول تشطيبات"}</option>
                <option>{"مطوّر أو فريق فندقي"}</option>
                <option>{"عميل خاص"}</option>
                <option>{"غير ذلك"}</option>
              </select>
            </div>
            <div className={"field"}>
              <label htmlFor={"f-project"}>{"المشروع وموقعه"}</label>
              <input
                id={"f-project"}
                name={"project"}
                type={"text"}
                placeholder={"بنتهاوس، وسط مدينة دبي"}
              />
            </div>
            <div className={"field full"}>
              <label htmlFor={"f-msg"}>{"ما تحتاجونه"}</label>
              <textarea
                id={"f-msg"}
                name={"message"}
                rows={"5"}
                placeholder={
                  "النطاق، البرنامج الزمني، القطع أو الغرف، وأي ما يساعدنا على قراءة الرسومات"
                }
              ></textarea>
            </div>
            <div className={"field full file"}>
              <label htmlFor={"f-files"}>{"الرسومات والمستندات"}</label>
              <input
                id={"f-files"}
                name={"files"}
                type={"file"}
                multiple
                accept={".pdf,.dwg,.dxf,.xlsx,.xls,.zip,.jpg,.jpeg,.png"}
              />
              <span className={"hint"}>
                {
                  "PDF أو DWG أو DXF أو Excel أو صور أو ملف ZIP، حتى 3 ميغابايت إجمالاً عبر النموذج. للملفات الأكبر: info@calibro.ae أو واتساب. تبقى رسوماتكم سرّية."
                }
              </span>
            </div>
            <div className={"field full"}>
              <p className={"form-note"}>
                {"بإرسال هذا النموذج توافقون على "}
                <a className={"link"} href={"/privacy-policy"} hrefLang={"en"}>
                  {"سياسة الخصوصية"}
                </a>
                {". تستخدم كاليبرو بياناتكم للردّ على هذا الطلب فقط."}
              </p>
            </div>
            <div
              className={
                "field full actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
              }
            >
              <button className={"btn"} type={"submit"}>
                {"أرسل رسوماتك"}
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
    </>
  );
}

export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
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
                  "صورة استوديو بالأبيض والأسود لعبد الرحمن حسن، مهندس معماري، تطوير التصميم والمشاريع في كاليبرو، بقميص بولو أسود عاقداً ذراعيه، مفرَّغة على خلفية بيضاء"
                }
              />
            </div>
            <figcaption className={"sheet-cap"}>
              <div className={"a"}>{"عبد الرحمن حسن"}</div>
              <div className={"b"}>
                {"مهندس معماري | تطوير التصميم والمشاريع"}
              </div>
            </figcaption>
          </figure>
          <div className={"txt s2"}>
            <span className={"lbl"}>
              <b>{"( 01 )"}</b>
              {"المهندس المعماري"}
            </span>
            <h2 className={"title"} id={"who-h"}>
              {"عبد الرحمن حسن"}
            </h2>
            <p>
              {
                "مهندس معماري، مسؤول عن تطوير التصميم والمشاريع في كاليبرو. وتطوير التصميم والمشاريع هو حيث تتحوّل رسومات المصمم إلى رسومات تنفيذية وعيّنات وإنتاج وتسليم."
              }
            </p>
            <a className={"link"} href={"/ar/contact"}>
              {"ابدأ مشروعاً"}
            </a>
          </div>
        </div>
      </section>
      <section className={"dark sec tw:py-(--sec)"} aria-labelledby={"inc-h"}>
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 02 )"}</b>
                </span>
                <h2 className={"title"} id={"inc-h"}>
                  {"كيف نعمل"}
                </h2>
              </div>
            </div>
          </div>
          <dl className={"facts"}>
            <div>
              <dt>{"الرسم هو العقد"}</dt>
              <dd>
                {
                  "تُفصَّل كل قطعة في رسم تنفيذي يُعاد للاعتماد، وتُعتمد التشطيبات بالعيّنات، وتُصنع نماذج أولية للقطع الحرجة."
                }
              </dd>
            </div>
            <div>
              <dt>{"ست نقاط توقف"}</dt>
              <dd>
                {
                  "يتوقف الإنتاج عند ست محطات فحص، وتُقيَّم كل قطعة من 100 ولا تُفرَج دون 90."
                }
              </dd>
            </div>
            <div>
              <dt>{"هندسة القيمة"}</dt>
              <dd>
                {
                  "تغيّر ما لا يُرى، لا ما يراه العميل، وكل تغيير بموافقة المصمم الخطية."
                }
              </dd>
            </div>
            <div>
              <dt>{"الاسم"}</dt>
              <dd>
                {
                  "«كاليبرو» بالإيطالية هو القدمة ذات الورنية، الأداة التي تقيس القطعة مقابل رسمها. ومنه الشعار: كما رُسم تماماً."
                }
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"faq-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"faq-h"} data-idx={"( 03 )"}>
            {"أسئلة عن كاليبرو"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>{"هل تملك كاليبرو مصنعاً؟"}</summary>
              <p>
                {
                  "لا. يُنفَّذ الإنتاج في ورش شريكة مدقَّقة في الإمارات تُختار لكل مشروع، وتملك كاليبرو الرسومات التنفيذية والإشراف والفحوصات وقرار الإفراج، وتبقى جهة المسؤولية الواحدة."
                }
              </p>
            </details>
            <details>
              <summary>{"أين يقع الاستوديو؟"}</summary>
              <p>
                {
                  "في شارع 47 بمنطقة جبل علي الصناعية، دبي، والزيارة بموعد مسبق."
                }
              </p>
            </details>
            <details>
              <summary>{"كيف أبدأ؟"}</summary>
              <p>
                {
                  "أرسلوا الرسومات أو المواصفات أو جدول الكميات أو حتى رسماً أولياً عبر صفحة اتصل بنا أو واتساب، ونردّ بالأسئلة ومنهجية التنفيذ والجدول الزمني."
                }
              </p>
            </details>
          </div>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {"الصفحة الإنجليزية الأكثر تفصيلاً: "}
            <a className={"link"} href={"/about"} hrefLang={"en"} lang={"en"}>
              {"English"}
            </a>
          </span>
          <a className={"link"} href={"/ar/process"}>
            {"كيف نعمل"}
          </a>
        </div>
      </section>
    </>
  );
}

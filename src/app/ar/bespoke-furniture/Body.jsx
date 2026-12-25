export default function Body() {
  return (
    <>
      <section className={"dark sec tw:py-(--sec)"} aria-labelledby={"inc-h"}>
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 02 )"}</b>
                </span>
                <h2 className={"title"} id={"inc-h"}>
                  {"ماذا نصنع"}
                </h2>
              </div>
            </div>
          </div>
          <dl className={"facts"}>
            <div>
              <dt>{"المقاعد المنجَّدة"}</dt>
              <dd>
                {
                  "أرائك ومقاعد معيارية وكراسي استرخاء ومقاعد طعام، بهياكل خشبية أو فولاذية وتنجيد بقماش المصمم أو جلده."
                }
              </dd>
            </div>
            <div>
              <dt>{"الطاولات والخزائن"}</dt>
              <dd>
                {
                  "طاولات طعام وقهوة وجانبية، كونسولات وخزائن وبوفيهات، بقشرة خشب أو خشب صلب وأسطح حجرية ومعدنية."
                }
              </dd>
            </div>
            <div>
              <dt>{"الأسرّة وألواح الرأس"}</dt>
              <dd>
                {
                  "أسرّة منجَّدة أو بألواح خشبية، وألواح رأس بعرض الجدار مع وحدات جانبية وإضاءة مدمجة."
                }
              </dd>
            </div>
            <div>
              <dt>{"القطع المميزة"}</dt>
              <dd>
                {
                  "بارات ووحدات عرض وأثاث استقبال: القطع الفريدة التي تعرّف الغرفة، مهندسة لتُصنع وتُنقل وتُركَّب."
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
          <h2 className={"lbl"} id={"faq-h"} data-idx={"( 01 )"}>
            {"أسئلة عن الأثاث حسب الطلب"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>{"هل تصنعون قطعة واحدة أم حزماً كاملة؟"}</summary>
              <p>
                {
                  "كلاهما. تصنع كاليبرو قطعة مميزة واحدة وفق رسم المصمم، كما تنفّذ حزم أثاث كاملة لمسكن أو استقبال أو مكان عمل ضمن برنامج زمني واحد."
                }
              </p>
            </details>
            <details>
              <summary>{"ماذا تحتاجون من المصمم لتقديم عرض السعر؟"}</summary>
              <p>
                {
                  "رسومات كل قطعة (مساقط وواجهات وقطاعات، أو صورة مرجعية بالأبعاد)، وجدول التشطيبات أو المواصفات، والكميات والبرنامج الزمني. يفيد جدول الكميات لكنه ليس شرطاً."
                }
              </p>
            </details>
            <details>
              <summary>{"أين يُصنع الأثاث؟"}</summary>
              <p>
                {
                  "في ورش شريكة مدقَّقة في الإمارات تُختار بحسب خامات المشروع وحجمه. لا تملك كاليبرو مصنعاً؛ بل تملك الرسومات التنفيذية والإشراف والفحوصات عند نقاط التوقف وقرار الإفراج."
                }
              </p>
            </details>
          </div>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {"الصفحة الإنجليزية الأكثر تفصيلاً: "}
            <a
              className={"link"}
              href={"/bespoke-furniture"}
              hrefLang={"en"}
              lang={"en"}
            >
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

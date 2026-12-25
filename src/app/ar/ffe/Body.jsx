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
                  {"ماذا تشمل حزمة FF&E"}
                </h2>
              </div>
            </div>
          </div>
          <dl className={"facts"}>
            <div>
              <dt>{"مصنوع وفق الرسم"}</dt>
              <dd>
                {
                  "أرائك ومقاعد وطاولات وأسرّة وخزائن وقطع مميزة من رسومات المصمم."
                }
              </dd>
            </div>
            <div>
              <dt>{"نجارة ثابتة"}</dt>
              <dd>
                {
                  "خزائن وتكسيات ومغاسل وجدران تلفاز ومكاتب استقبال حين تشملها الحزمة."
                }
              </dd>
            </div>
            <div>
              <dt>{"بنود مشتراة"}</dt>
              <dd>
                {
                  "أثاث وإضاءة وسجاد ومرايا وإكسسوارات محددة، تُورَّد كما سُمِّيت وتُفحص عند الوصول."
                }
              </dd>
            </div>
            <div>
              <dt>{"التوصيل والتركيب"}</dt>
              <dd>
                {
                  "تجميع وتوصيل وتركيب وتسليم كنطاق واحد. لا تشمل الحزمة معدات التشغيل OS&E إلا باتفاق."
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
            {"أسئلة عن FF&E"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>{"ما الفرق بين FF&E وOS&E؟"}</summary>
              <p>
                {
                  "FF&E هي الأثاث والتجهيزات والمعدات التي تؤثث المكان: الأثاث المتحرك والنجارة الثابتة والإضاءة والأعمال الفنية والإكسسوارات. أما OS&E فهي مستلزمات التشغيل: البياضات وأدوات المائدة ومعدات خدمات الغرف. تورّد كاليبرو FF&E، وتُضاف OS&E باتفاق المشروع فقط."
                }
              </p>
            </details>
            <details>
              <summary>{"من يتحمّل عقد حزمة FF&E؟"}</summary>
              <p>
                {
                  "كاليبرو. تقع القطع المصنوعة والبنود المشتراة تحت عقد واحد وبرنامج واحد، فتكون جهة المسؤولية واحدة عن المواصفات والتوصيل والتركيب والملاحظات."
                }
              </p>
            </details>
            <details>
              <summary>{"هل تورّدون تجهيزات الفنادق؟"}</summary>
              <p>
                {
                  "نعم، للمناطق العامة والاستقبالات، ببناء بمواصفات تعاقدية وإسفنج وأقمشة مقاومة للحريق حين يحددها المشروع، ونماذج تُعتمد قبل التنفيذ. مراجع كاليبرو الفندقية حتى الآن استقبالات وردهات؛ وتُسعَّر برامج غرف النزلاء مشروعاً بمشروع."
                }
              </p>
            </details>
          </div>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {"الصفحة الإنجليزية الأكثر تفصيلاً: "}
            <a className={"link"} href={"/ffe"} hrefLang={"en"} lang={"en"}>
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

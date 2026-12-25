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
                  {"ماذا ننفّذ"}
                </h2>
              </div>
            </div>
          </div>
          <dl className={"facts"}>
            <div>
              <dt>{"خزائن الملابس والمغاسل"}</dt>
              <dd>
                {
                  "خزائن مدمجة وغرف ملابس بتجهيزاتها الداخلية وإضاءتها، ووحدات مغاسل بأسطح حجرية وأحواض مدمجة وخزائن مرايا."
                }
              </dd>
            </div>
            <div>
              <dt>{"جدران التلفاز والتكسيات"}</dt>
              <dd>
                {
                  "تكسيات جدران وأسقف بالقشرة الخشبية واللاكيه والحجر، وجدران تلفاز بخدمات مخفية، ورفوف ووحدات عرض بإضاءة مدمجة."
                }
              </dd>
            </div>
            <div>
              <dt>{"مكاتب الاستقبال"}</dt>
              <dd>
                {
                  "مكاتب استقبال وبارات وكاونترات مميزة للفنادق والمكاتب وردهات المساكن، مهندسة للاستخدام اليومي."
                }
              </dd>
            </div>
            <div>
              <dt>{"للمقاولين"}</dt>
              <dd>
                {
                  "حزمة واحدة للنجارة الثابتة والأثاث المتحرك بعقد واحد وبرنامج واحد، مع رسومات تنفيذية تُقدَّم لاعتماد المصمم."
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
            {"أسئلة عن أعمال النجارة"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>{"هل ترفعون قياسات الموقع قبل التصنيع؟"}</summary>
              <p>
                {
                  "نعم. تُفصَّل النجارة الثابتة على رفع مساحي للموقع لا على الرسم المعماري وحده، لتلتقي الخزائن والتكسيات والمغاسل بالجدران والأرضيات والخدمات كما نُفِّذت."
                }
              </p>
            </details>
            <details>
              <summary>{"هل تعملون كمقاول نجارة من الباطن؟"}</summary>
              <p>
                {
                  "نعم. تورّد كاليبرو وتركّب النجارة والأثاث المتحرك كحزمة واحدة ضمن برنامج المقاول، مع رسومات تنفيذية تُعتمد من المصمم ونقاط توقف يُتفق عليها مع فريق الموقع."
                }
              </p>
            </details>
            <details>
              <summary>{"أي التشطيبات يمكن تحديدها؟"}</summary>
              <p>
                {
                  "قشرة خشب طبيعية ومعاد تكوينها، صبغات وزيوت ولاكيه، لامينيت، أسطح حجرية، حليات معدنية وإضاءة مدمجة؛ تُعتمد كل منها بعيّنة قبل الإنتاج."
                }
              </p>
            </details>
          </div>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {"الصفحة الإنجليزية الأكثر تفصيلاً: "}
            <a className={"link"} href={"/joinery"} hrefLang={"en"} lang={"en"}>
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

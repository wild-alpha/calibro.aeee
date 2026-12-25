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
                  {"الخطوات الست"}
                </h2>
              </div>
            </div>
          </div>
          <dl className={"facts"}>
            <div>
              <dt>{"01 مراجعة الرسومات · 02 الرسومات التنفيذية"}</dt>
              <dd>
                {
                  "نقرأ رسوماتكم ومواصفاتكم وجدول الكميات بعين الصانع ونطرح الأسئلة مبكراً، ثم نفصّل كل قطعة للإنتاج ونعيدها إليكم للاعتماد قبل قطع أي خامة."
                }
              </dd>
            </div>
            <div>
              <dt>{"03 العيّنات والنماذج الأولية"}</dt>
              <dd>
                {
                  "تُعتمد عيّنات القشرة والصبغات واللاكيه والحجر والمعادن والأقمشة والجلود، ويُصنع نموذج أولي للقطع الحرجة قبل الإفراج عن الطلب للإنتاج."
                }
              </dd>
            </div>
            <div>
              <dt>{"04 الإنتاج · 05 ضبط الجودة"}</dt>
              <dd>
                {
                  "يُنفَّذ الإنتاج في ورشة شريكة مدقَّقة تحت إشراف كاليبرو، وتُفحص كل قطعة مقابل رسمها المعتمد وتُقيَّم من 100 قبل مغادرة الورشة."
                }
              </dd>
            </div>
            <div>
              <dt>{"06 التركيب والتسليم"}</dt>
              <dd>
                {
                  "توصيل وتركيب وضبط بفريق كاليبرو وفق برنامج المقاول، وإغلاق قائمة الملاحظات معكم قبل التسليم، ثم المتابعة بعد الإشغال."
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
            {"أسئلة عن المنهجية"}
          </h2>
          <div className={"bodycol faq-list"}>
            <details>
              <summary>{"كم يستغرق مشروع أثاث حسب الطلب؟"}</summary>
              <p>
                {
                  "يعتمد على حجم الحزمة والخامات والاعتمادات. يُتفق على البرنامج الزمني عند الطلب مع تحديد نقاط التوقف، ويُتابَع مقابل الاعتمادات أثناء التنفيذ. اطلبوا البرنامج مع عرض السعر."
                }
              </p>
            </details>
            <details>
              <summary>{"هل يمكن تغيير التصميم بعد الطلب؟"}</summary>
              <p>
                {
                  "نعم، قبل نقطة التوقف المعنية. يُسعَّر التغيير ويُجدوَل، ولا يُنفَّذ إلا بعد موافقة المصمم الخطية."
                }
              </p>
            </details>
            <details>
              <summary>{"من يركّب الأثاث؟"}</summary>
              <p>
                {
                  "فريق تركيب كاليبرو بالتنسيق مع المقاول الرئيسي أو فريق موقع العميل، مع إغلاق قائمة الملاحظات عند التسليم."
                }
              </p>
            </details>
          </div>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {"الصفحة الإنجليزية الأكثر تفصيلاً: "}
            <a className={"link"} href={"/process"} hrefLang={"en"} lang={"en"}>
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

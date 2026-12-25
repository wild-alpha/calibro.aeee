export default function Body() {
  return (
    <>
      <figure className={"wrap tw:px-(--m) cover cover-wide"}>
        <div className={"ph"}>
          <img
            src={"/img/ilprimo-living-2560.webp"}
            srcSet={
              "/img/w400/ilprimo-living-2560.webp 400w, /img/w800/ilprimo-living-2560.webp 800w, /img/w1400/ilprimo-living-2560.webp 1400w, /img/ilprimo-living-2560.webp 2560w"
            }
            sizes={"(max-width: 760px) 100vw, 82vw"}
            width={"2560"}
            height={"1706"}
            fetchPriority={"high"}
            decoding={"async"}
            alt={
              "غرفة المعيشة في بنتهاوس إل بريمو بأرائك معيارية وكراسي استرخاء وطاولة قهوة زجاجية من صنع كاليبرو، وأفق وسط مدينة دبي خلف الواجهة الزجاجية"
            }
          />
        </div>
        <figcaption className={"sheet-cap"}>
          <div className={"a"}>
            {
              "غرفة المعيشة. الأرائك المعيارية وكراسي الاسترخاء وطاولة القهوة من صنع كاليبرو."
            }
          </div>
          <div className={"b"}>{"تصوير: كاليبرو"}</div>
        </figcaption>
      </figure>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        aria-labelledby={"brief-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"brief-h"} data-idx={"( 01 )"}>
            {"المطلوب"}
          </h2>
          <div className={"bodycol prose"}>
            <p className={"answer"}>
              {
                "صمّم مكتب WEDO Interiors البنتهاوس كفراغ داخلي متصل: مساحات معيشة وطعام مفتوحة على أفق المدينة، وأجنحة خاصة بالألوان نفسها. رُسمت كل قطعة أثاث لموضعها في الغرفة بدل اختيارها من مجموعة جاهزة، فكان لا بد من صنعها."
              }
            </p>
          </div>
        </div>
      </section>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"scope-h"}
      >
        <div className={"grid tw:grid cols"}>
          <h2 className={"lbl"} id={"scope-h"} data-idx={"( 02 )"}>
            {"نطاق كاليبرو"}
          </h2>
          <div className={"bodycol prose"}>
            <p>
              {
                "هندست كاليبرو وأنتجت حزمة الأثاث المتحرك. التصميم لمكتب WEDO Interiors؛ أما الرسومات التنفيذية والعيّنات والإنتاج في ورش شريكة مدقَّقة في الإمارات وضبط الجودة والتوصيل والتركيب فلكاليبرو."
              }
            </p>
            <ul>
              <li>
                <strong>{"غرفة المعيشة:"}</strong>
                {
                  " أرائك معيارية وكراسي استرخاء بظهور منحنية وطاولات قهوة وجانبية"
                }
              </li>
              <li>
                <strong>{"غرفة الطعام:"}</strong>
                {" طاولة طعام وكراسيها"}
              </li>
              <li>
                <strong>{"الأجنحة الخاصة:"}</strong>
                {" أسرّة منجَّدة وألواح رأس ووحدات جانبية وقطع ملابس"}
              </li>
              <li>
                <strong>{"المنهجية:"}</strong>
                {
                  " رسومات تنفيذية لكل قطعة، عيّنات ونماذج أولية معتمدة قبل الإنتاج، فحوصات عند نقاط التوقف، ثم التركيب في الموقع"
                }
              </li>
            </ul>
          </div>
        </div>
      </section>
      <div className={"wrap tw:px-(--m)"}>
        <div className={"gallery"}>
          <figure>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-dining.webp"}
                srcSet={
                  "/img/w400/ilprimo-dining.webp 400w, /img/w800/ilprimo-dining.webp 800w, /img/ilprimo-dining.webp 1400w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"1400"}
                height={"1866"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "غرفة الطعام في بنتهاوس إل بريمو بطاولة وكراسي من صنع كاليبرو"
                }
              />
            </div>
            <figcaption>{"غرفة الطعام."}</figcaption>
          </figure>
          <figure>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-chair.webp"}
                srcSet={
                  "/img/w400/ilprimo-chair.webp 400w, /img/w800/ilprimo-chair.webp 800w, /img/ilprimo-chair.webp 1400w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"1400"}
                height={"1866"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "طاولات قهوة بأسطح رخامية من صنع كاليبرو أمام جدار التلفاز في غرفة معيشة بنتهاوس إل بريمو"
                }
              />
            </div>
            <figcaption>{"طاولات القهوة، غرفة المعيشة."}</figcaption>
          </figure>
          <figure>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-bedroom.webp"}
                srcSet={
                  "/img/w400/ilprimo-bedroom.webp 400w, /img/w800/ilprimo-bedroom.webp 800w, /img/w1400/ilprimo-bedroom.webp 1400w, /img/ilprimo-bedroom.webp 2000w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"2000"}
                height={"1334"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "غرفة نوم في بنتهاوس إل بريمو بسرير منجَّد ولوح رأس بعرض الجدار من صنع كاليبرو"
                }
              />
            </div>
            <figcaption>{"جناح خاص."}</figcaption>
          </figure>
          <figure>
            <div className={"ph"}>
              <img
                src={"/img/ilprimo-table.webp"}
                srcSet={
                  "/img/w400/ilprimo-table.webp 400w, /img/w800/ilprimo-table.webp 800w, /img/ilprimo-table.webp 1400w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 82vw, 68vw"
                }
                width={"1400"}
                height={"1866"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "طاولة طعام بقاعدة خشبية مضلّعة وسطح زجاجي مع كراسي منجَّدة في بنتهاوس إل بريمو، من صنع كاليبرو"
                }
              />
            </div>
            <figcaption>{"تفصيل طاولة الطعام."}</figcaption>
          </figure>
        </div>
      </div>
      <section
        className={"dark sec tw:py-(--sec)"}
        aria-labelledby={"credits-h"}
      >
        <div className={"wrap tw:px-(--m)"}>
          <div className={"full"}>
            <div className={"head-row"}>
              <div className={"s2"}>
                <span className={"lbl"}>
                  <b>{"( 03 )"}</b>
                </span>
                <h2 className={"title"} id={"credits-h"}>
                  {"الفريق"}
                </h2>
              </div>
              <div className={"s1 soft tw:text-(color:--fg-2)"}>
                {"يُنسب التصميم إلى المصمم، وتُنسب الهندسة والإنتاج إلى كاليبرو."}
              </div>
            </div>
          </div>
          <dl className={"facts num tw:tabular-nums"}>
            <div>
              <dt>{"التصميم الداخلي"}</dt>
              <dd>
                <span lang={"en"}>{"WEDO Interiors"}</span>
              </dd>
            </div>
            <div>
              <dt>{"الأثاث"}</dt>
              <dd>{"كاليبرو، وفق رسومات المصمم"}</dd>
            </div>
            <div>
              <dt>{"نوع المشروع"}</dt>
              <dd>{"مسكن خاص · بنتهاوس"}</dd>
            </div>
            <div>
              <dt>{"الخدمات"}</dt>
              <dd>
                <a className={"link"} href={"/ar/bespoke-furniture"}>
                  {"الأثاث حسب الطلب"}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

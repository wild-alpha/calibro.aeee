export default function Body() {
  return (
    <>
      <section
        className={"wrap tw:px-(--m) sec tw:py-(--sec)"}
        style={{ paddingTop: "0" }}
        aria-labelledby={"list-h"}
      >
        <h2 className={"sr"} id={"list-h"}>
          {"جميع المشاريع"}
        </h2>
        <div className={"cards"}>
          <a className={"card wide"} href={"/ar/projects/il-primo-penthouse"}>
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
                alt={"غرفة المعيشة في بنتهاوس إل بريمو بأثاث من صنع كاليبرو"}
              />
            </div>
            <div className={"meta num tw:tabular-nums"}>
              <h3>{"بنتهاوس إل بريمو"}</h3>
              <span className={"loc"}>
                {"وسط مدينة دبي · بنتهاوس · 492 م²"}
              </span>
              <span className={"credit"}>
                {"التصميم الداخلي: "}
                <span lang={"en"}>{"WEDO Interiors"}</span>
              </span>
            </div>
          </a>
          <a
            className={"card"}
            href={"/projects/grand-bleu-tower-1"}
            hrefLang={"en"}
          >
            <div className={"ph"}>
              <img
                src={"/img/grandbleu-living.webp"}
                srcSet={
                  "/img/w400/grandbleu-living.webp 400w, /img/w800/grandbleu-living.webp 800w, /img/w1400/grandbleu-living.webp 1400w, /img/grandbleu-living.webp 2000w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"2000"}
                height={"1334"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "غرفة معيشة في جراند بلو تاور 1 بأثاث ونجارة من صنع كاليبرو"
                }
              />
            </div>
            <div className={"meta num tw:tabular-nums"}>
              <h3>{"جراند بلو تاور 1"}</h3>
              <span className={"loc"}>{"إعمار بيتشفرونت · 195 م²"}</span>
              <span className={"credit"}>
                {"التصميم الداخلي: "}
                <span lang={"en"}>{"WEDO Interiors"}</span>
              </span>
            </div>
          </a>
          <a className={"card"} href={"/projects/study-house"} hrefLang={"en"}>
            <div className={"ph"}>
              <img
                src={"/img/studyhouse-cinema.webp"}
                srcSet={
                  "/img/w400/studyhouse-cinema.webp 400w, /img/w800/studyhouse-cinema.webp 800w, /img/w1400/studyhouse-cinema.webp 1400w, /img/studyhouse-cinema.webp 1600w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"1600"}
                height={"1066"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "سينما خاصة في ستادي هاوس بأرائك قابلة للاستلقاء من صنع كاليبرو"
                }
              />
            </div>
            <div className={"meta num tw:tabular-nums"}>
              <h3>{"ستادي هاوس"}</h3>
              <span className={"loc"}>
                {"الخوانيج · مسكن، غرفة سينما · 203.9 م²"}
              </span>
              <span className={"credit"}>
                {"التصميم الداخلي: "}
                <span lang={"en"}>{"ISTO Architecture"}</span>
              </span>
            </div>
          </a>
          <a
            className={"card"}
            href={"/projects/sobha-s-tower"}
            hrefLang={"en"}
          >
            <div className={"ph"}>
              <img
                src={"/img/sobha-lounge.webp"}
                srcSet={
                  "/img/w400/sobha-lounge.webp 400w, /img/w800/sobha-lounge.webp 800w, /img/sobha-lounge.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "ركن جلوس في بنتهاوس صبحا – برج S بكراسي نحتية من صنع كاليبرو"
                }
              />
            </div>
            <div className={"meta num tw:tabular-nums"}>
              <h3>{"صبحا – برج S"}</h3>
              <span className={"loc"}>{"دبي · بنتهاوس · 624 م²"}</span>
              <span className={"credit"}>
                {"التصميم الداخلي: "}
                <span lang={"en"}>{"FF+D Architects"}</span>
              </span>
            </div>
          </a>
          <a
            className={"card"}
            href={"/projects/dubai-hills-fairways"}
            hrefLang={"en"}
          >
            <div className={"ph"}>
              <img
                src={"/img/dubaihills-living.webp"}
                srcSet={
                  "/img/w400/dubaihills-living.webp 400w, /img/w800/dubaihills-living.webp 800w, /img/dubaihills-living.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"1080"}
                height={"1406"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "غرفة معيشة بارتفاع مزدوج في فيلا بدبي هيلز فيروايز بأثاث من صنع كاليبرو"
                }
              />
            </div>
            <div className={"meta num tw:tabular-nums"}>
              <h3>{"دبي هيلز فيروايز"}</h3>
              <span className={"loc"}>
                {"دبي هيلز إستيت · فيلا · 1,502 م²"}
              </span>
              <span className={"credit"}>
                {"التصميم الداخلي: "}
                <span lang={"en"}>{"Jadex Studio"}</span>
              </span>
            </div>
          </a>
          <a
            className={"card"}
            href={"/projects/private-office-vision-tower"}
            hrefLang={"en"}
          >
            <div className={"ph"}>
              <img
                src={"/img/office-vision.webp"}
                srcSet={
                  "/img/w400/office-vision.webp 400w, /img/w800/office-vision.webp 800w, /img/w1400/office-vision.webp 1400w, /img/office-vision.webp 1874w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"1874"}
                height={"1312"}
                loading={"lazy"}
                decoding={"async"}
                alt={"صالة تنفيذية في مكتب خاص بفيجن تاور بأثاث من صنع كاليبرو"}
              />
            </div>
            <div className={"meta num tw:tabular-nums"}>
              <h3>{"مكتب خاص، فيجن تاور"}</h3>
              <span className={"loc"}>
                {"الخليج التجاري · مكان عمل · 2,185 م²"}
              </span>
              <span className={"credit"}>
                {"التصميم الداخلي: "}
                <span lang={"en"}>{"BH Architects"}</span>
              </span>
            </div>
          </a>
          <a
            className={"card"}
            href={"/projects/so-uptown-tower"}
            hrefLang={"en"}
          >
            <div className={"ph"}>
              <img
                src={"/img/souptown-reception.webp"}
                srcSet={
                  "/img/w400/souptown-reception.webp 400w, /img/w800/souptown-reception.webp 800w, /img/souptown-reception.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"1080"}
                height={"1410"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "الاستقبال الثانوي في SO/ أبتاون تاور بأثاث من صنع كاليبرو"
                }
              />
            </div>
            <div className={"meta num tw:tabular-nums"}>
              <h3>{"SO/ أبتاون تاور"}</h3>
              <span className={"loc"}>
                {"أبتاون دبي · استقبال فندقي · 314.6 م²"}
              </span>
              <span className={"credit"}>{"حزمة الأثاث: كاليبرو"}</span>
            </div>
          </a>
          <a
            className={"card"}
            href={"/projects/beauport-tower"}
            hrefLang={"en"}
          >
            <div className={"ph"}>
              <img
                src={"/img/beauport-living.webp"}
                srcSet={
                  "/img/w400/beauport-living.webp 400w, /img/w800/beauport-living.webp 800w, /img/beauport-living.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"1080"}
                height={"1410"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "غرفة معيشة في بيوبورت تاور بدبي مارينا بأثاث من صنع كاليبرو"
                }
              />
            </div>
            <div className={"meta num tw:tabular-nums"}>
              <h3>{"بيوبورت تاور"}</h3>
              <span className={"loc"}>{"دبي مارينا · مسكن · 202.4 م²"}</span>
              <span className={"credit"}>
                {"التصميم الداخلي: "}
                <span lang={"en"}>{"M-Studio"}</span>
              </span>
            </div>
          </a>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {
              "صفحات المشاريع التفصيلية متاحة بالإنجليزية حتى تكتمل النسخ العربية؛ ويُنسب كل مشروع إلى مصممه."
            }
          </span>
          <a className={"link"} href={"/ar/process"}>
            {"كيف يسير المشروع"}
          </a>
        </div>
      </section>
    </>
  );
}

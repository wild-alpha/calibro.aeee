export default function Body() {
  return (
    <>
      <SectionIntro />
      <SectionProj />
      <SectionCaps />
      <SectionDraw />
      <SectionStudio />
      <SectionProc />
      <SectionSpec />
      <SectionFaq />
    </>
  );
}
function SectionIntro() {
  return (
    <section className={"wrap tw:px-(--m) sec-s"} aria-labelledby={"intro-h"}>
      <div className={"blk"}>
        <div className={"txt s2"}>
          <h2 className={"lbl"} id={"intro-h"} data-idx={"( 01 )"}>
            {"كاليبرو · دبي"}
          </h2>
          <p className={"answer"}>
            {
              "كاليبرو استوديو في دبي للأثاث حسب الطلب وأعمال النجارة وتجهيزات FF&E التعاقدية، يعمل وفق رسومات المهندسين المعماريين ومصممي الديكور. يأخذ رسومات المصمم ويسلّمها قطعاً منفَّذة: مفصَّلة في رسومات تنفيذية، معتمدة بالعيّنات، مصنوعة في ورش شريكة مدقَّقة في الإمارات، مركَّبة ومتابَعة بعد التسليم."
            }
          </p>
          <div
            className={
              "actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
            }
          >
            <a className={"link"} href={"/ar/about"}>
              {"الاستوديو"}
            </a>
            <a className={"link"} href={"/ar/contact"}>
              {"أرسل رسوماتك"}
            </a>
          </div>
        </div>
        <p className={"s1 small muted tw:text-(color:--fg-3)"}>
          {
            "الفيلم 01، 30 ثانية، صامت. فيلم توضيحي للعلامة؛ الصور في هذا الموقع لمشاريع كاليبرو."
          }
        </p>
      </div>
    </section>
  );
}
function SectionProj() {
  return (
    <section className={"strip-sec"} aria-labelledby={"proj-h"} data-strip={""}>
      <div className={"strip-head"}>
        <h2 className={"lbl"} id={"proj-h"} data-idx={"( 02 )"}>
          {"مشاريع مختارة"}
        </h2>
        <div className={"strip-nav"}>
          <button
            type={"button"}
            data-dir={"prev"}
            aria-label={"المشاريع السابقة"}
          >
            {"←"}
          </button>
          <button
            type={"button"}
            data-dir={"next"}
            aria-label={"المشاريع التالية"}
          >
            {"→"}
          </button>
        </div>
      </div>
      <div
        className={"strip"}
        role={"region"}
        tabIndex={"0"}
        aria-label={"ثمانية مشاريع في دبي: مرّر جانبياً"}
      >
        <a href={"/ar/projects/il-primo-penthouse"}>
          <div className={"ph"}>
            <img
              src={"/img/ilprimo-living-2560.webp"}
              srcSet={
                "/img/w400/ilprimo-living-2560.webp 400w, /img/w800/ilprimo-living-2560.webp 800w, /img/w1400/ilprimo-living-2560.webp 1400w, /img/ilprimo-living-2560.webp 2560w"
              }
              sizes={"(max-width: 760px) 190vw, 62vw"}
              width={"2560"}
              height={"1706"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "غرفة المعيشة في بنتهاوس إل بريمو بوسط مدينة دبي، بأرائك معيارية وكراسي استرخاء وطاولة قهوة زجاجية من صنع كاليبرو، وأفق المدينة خلف الواجهة الزجاجية"
              }
            />
          </div>
          <div className={"meta"}>
            <h3>{"بنتهاوس إل بريمو"}</h3>{" "}
            <span className={"loc"}>{"وسط مدينة دبي · بنتهاوس · 492 م²"}</span>{" "}
            <span className={"credit"}>
              {"التصميم الداخلي "}
              <span lang={"en"}>{"WEDO Interiors"}</span>
            </span>
          </div>
        </a>
        <a href={"/projects/grand-bleu-tower-1"} hrefLang={"en"}>
          <div className={"ph"}>
            <img
              src={"/img/grandbleu-living-2560.webp"}
              srcSet={
                "/img/w400/grandbleu-living-2560.webp 400w, /img/w800/grandbleu-living-2560.webp 800w, /img/w1400/grandbleu-living-2560.webp 1400w, /img/grandbleu-living-2560.webp 2560w"
              }
              sizes={"(max-width: 760px) 190vw, 62vw"}
              width={"2560"}
              height={"1706"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "غرفة معيشة في جراند بلو تاور 1 بأريكة بيضاء حسب الطلب وجدار تلفاز مكسو بالرخام وثريا حلقية نحاسية"
              }
            />
          </div>
          <div className={"meta"}>
            <h3>{"جراند بلو تاور 1"}</h3>{" "}
            <span className={"loc"}>{"إعمار بيتشفرونت · مسكن · 195 م²"}</span>{" "}
            <span className={"credit"}>
              {"التصميم الداخلي "}
              <span lang={"en"}>{"WEDO Interiors"}</span>
            </span>
          </div>
        </a>
        <a href={"/projects/study-house"} hrefLang={"en"}>
          <div className={"ph"}>
            <img
              src={"/img/studyhouse-cinema-2560.webp"}
              srcSet={
                "/img/w400/studyhouse-cinema-2560.webp 400w, /img/w800/studyhouse-cinema-2560.webp 800w, /img/w1400/studyhouse-cinema-2560.webp 1400w, /img/studyhouse-cinema-2560.webp 2560w"
              }
              sizes={"(max-width: 760px) 190vw, 62vw"}
              width={"2560"}
              height={"1706"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "سينما خاصة في ستادي هاوس بالخوانيج بصفّين من الأرائك القابلة للاستلقاء من صنع كاليبرو"
              }
            />
          </div>
          <div className={"meta"}>
            <h3>{"ستادي هاوس"}</h3>{" "}
            <span className={"loc"}>{"الخوانيج · غرفة سينما · 203.9 م²"}</span>{" "}
            <span className={"credit"}>
              {"التصميم الداخلي "}
              <span lang={"en"}>{"ISTO Architecture"}</span>
            </span>
          </div>
        </a>
        <a href={"/projects/sobha-s-tower"} hrefLang={"en"}>
          <div className={"ph"}>
            <img
              src={"/img/sobha-lounge.webp"}
              srcSet={
                "/img/w400/sobha-lounge.webp 400w, /img/w800/sobha-lounge.webp 800w, /img/sobha-lounge.webp 1080w"
              }
              sizes={"(max-width: 760px) 190vw, 62vw"}
              width={"1080"}
              height={"1440"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "ركن جلوس في بنتهاوس صبحا – برج S بكراسي نحتية حسب الطلب وجدار مدفأة مكسو بالبرونز"
              }
            />
          </div>
          <div className={"meta"}>
            <h3>{"صبحا – برج S"}</h3>{" "}
            <span className={"loc"}>{"دبي · بنتهاوس · 624 م²"}</span>{" "}
            <span className={"credit"}>
              {"التصميم الداخلي "}
              <span lang={"en"}>{"FF+D Architects"}</span>
            </span>
          </div>
        </a>
        <a href={"/projects/dubai-hills-fairways"} hrefLang={"en"}>
          <div className={"ph"}>
            <img
              src={"/img/dubaihills-living.webp"}
              srcSet={
                "/img/w400/dubaihills-living.webp 400w, /img/w800/dubaihills-living.webp 800w, /img/dubaihills-living.webp 1080w"
              }
              sizes={"(max-width: 760px) 190vw, 62vw"}
              width={"1080"}
              height={"1406"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "غرفة معيشة بارتفاع مزدوج في فيلا بدبي هيلز فيروايز بأرائك حسب الطلب وجدار رخامي"
              }
            />
          </div>
          <div className={"meta"}>
            <h3>{"دبي هيلز فيروايز"}</h3>{" "}
            <span className={"loc"}>{"دبي هيلز إستيت · فيلا · 1,502 م²"}</span>{" "}
            <span className={"credit"}>
              {"التصميم الداخلي "}
              <span lang={"en"}>{"Jadex Studio"}</span>
            </span>
          </div>
        </a>
        <a href={"/projects/private-office-vision-tower"} hrefLang={"en"}>
          <div className={"ph"}>
            <img
              src={"/img/office-vision.webp"}
              srcSet={
                "/img/w400/office-vision.webp 400w, /img/w800/office-vision.webp 800w, /img/w1400/office-vision.webp 1400w, /img/office-vision.webp 1874w"
              }
              sizes={"(max-width: 760px) 190vw, 62vw"}
              width={"1874"}
              height={"1312"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "صالة تنفيذية في مكتب خاص بفيجن تاور بأريكة منحنية وكراسي حسب الطلب"
              }
            />
          </div>
          <div className={"meta"}>
            <h3>{"مكتب خاص، فيجن تاور"}</h3>{" "}
            <span className={"loc"}>
              {"الخليج التجاري · مكان عمل · 2,185 م²"}
            </span>{" "}
            <span className={"credit"}>
              {"التصميم الداخلي "}
              <span lang={"en"}>{"BH Architects"}</span>
            </span>
          </div>
        </a>
        <a href={"/projects/so-uptown-tower"} hrefLang={"en"}>
          <div className={"ph"}>
            <img
              src={"/img/souptown-reception.webp"}
              srcSet={
                "/img/w400/souptown-reception.webp 400w, /img/w800/souptown-reception.webp 800w, /img/souptown-reception.webp 1080w"
              }
              sizes={"(max-width: 760px) 190vw, 62vw"}
              width={"1080"}
              height={"1410"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "الاستقبال الثانوي في فندق SO/ أبتاون تاور بأرائك وكراسي وطاولات حسب الطلب من صنع كاليبرو"
              }
            />
          </div>
          <div className={"meta"}>
            <h3>
              <span lang={"en"}>{"SO/"}</span>
              {" أبتاون تاور"}
            </h3>{" "}
            <span className={"loc"}>
              {"أبتاون دبي · استقبال فندقي · 314.6 م²"}
            </span>{" "}
            <span className={"credit"}>{"حزمة الأثاث كاليبرو"}</span>
          </div>
        </a>
        <a href={"/projects/beauport-tower"} hrefLang={"en"}>
          <div className={"ph"}>
            <img
              src={"/img/beauport-living.webp"}
              srcSet={
                "/img/w400/beauport-living.webp 400w, /img/w800/beauport-living.webp 800w, /img/beauport-living.webp 1080w"
              }
              sizes={"(max-width: 760px) 190vw, 62vw"}
              width={"1080"}
              height={"1410"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "غرفة معيشة في مسكن ببرج بيوبورت في مارينا دبي بأثاث حسب الطلب من صنع كاليبرو"
              }
            />
          </div>
          <div className={"meta"}>
            <h3>{"برج بيوبورت"}</h3>{" "}
            <span className={"loc"}>{"مارينا دبي · مسكن · 202.4 م²"}</span>{" "}
            <span className={"credit"}>
              {"التصميم الداخلي "}
              <span lang={"en"}>{"M-Studio"}</span>
            </span>
          </div>
        </a>
      </div>
      <div className={"strip-foot"}>
        <a className={"link"} href={"/ar/projects"}>
          {"جميع المشاريع الثمانية"}
        </a>
      </div>
    </section>
  );
}
function SectionCaps() {
  return (
    <section
      className={"wrap tw:px-(--m) dark caps-band"}
      aria-labelledby={"caps-h"}
    >
      <div className={"full"}>
        <div className={"head-row"}>
          <div className={"s2"}>
            <span className={"lbl"}>
              <b>{"( 03 )"}</b>
              {"الخدمات"}
            </span>
            <h2 className={"title"} id={"caps-h"}>
              {"ماذا نقدّم"}
            </h2>
          </div>
          <p className={"s1 soft tw:text-(color:--fg-2)"}>
            {"خمس خدمات، عقد واحد، جهة مسؤولية واحدة."}
          </p>
        </div>
      </div>
      <ol className={"caps"} style={{ marginTop: "var(--gap)" }}>
        <li>
          <a href={"/ar/bespoke-furniture"}>
            <span className={"idx"}>{"01"}</span>
            <h3>{"الأثاث حسب الطلب"}</h3>
            <p>
              {
                "أرائك ومقاعد وطاولات وأسرّة وخزائن، تُصنع وفق رسوماتكم وتشطيباتكم وأبعادكم."
              }
            </p>
          </a>
        </li>
        <li>
          <a href={"/ar/joinery"}>
            <span className={"idx"}>{"02"}</span>
            <h3>{"أعمال النجارة"}</h3>
            <p>
              {
                "خزائن ملابس وتكسيات جدران ووحدات مغاسل وجدران تلفاز ومكاتب استقبال، مفصَّلة على قياس العمارة الداخلية."
              }
            </p>
          </a>
        </li>
        <li>
          <a href={"/ar/ffe"}>
            <span className={"idx"}>{"03"}</span>
            <h3>{"تجهيزات FF&E التعاقدية"}</h3>
            <p>
              {
                "حزم أثاث متكاملة للمساكن والاستقبالات وأماكن العمل والفنادق، تُصنع وتُورَّد كنطاق واحد."
              }
            </p>
          </a>
        </li>
        <li>
          <a href={"/value-engineering"} hrefLang={"en"}>
            <span className={"idx"}>{"04"}</span>
            <h3>{"هندسة القيمة"}</h3>
            <p>
              {
                "بدائل في الخامات وطرق التصنيع تحقق الميزانية والجدول الزمني من دون تغيير ما يراه العميل."
              }
            </p>
          </a>
        </li>
        <li>
          <a href={"/delivery-installation"} hrefLang={"en"}>
            <span className={"idx"}>{"05"}</span>
            <h3>{"التركيب وخدمة ما بعد التسليم"}</h3>
            <p>
              {
                "التوصيل والتركيب والتسليم في الموقع، ثم المتابعة بعد إشغال المكان."
              }
            </p>
          </a>
        </li>
      </ol>
    </section>
  );
}
function SectionDraw() {
  return (
    <section className={"sec tw:py-(--sec)"} aria-labelledby={"draw-h"}>
      <div className={"wrap tw:px-(--m)"}>
        <div className={"blk ed"}>
          <div className={"txt s1"}>
            <span className={"lbl"}>
              <b>{"( 04 )"}</b>
              {"من الرسم إلى القطعة"}
            </span>
            <h2 className={"title"} id={"draw-h"}>
              {"كل بُعد يُحسم على الورق أولاً"}
            </h2>
            <p>
              {
                "تُرسم كل قطعة بالمسقط والواجهات والقطاع على لوحة كاليبرو الخاصة، مع تحديد التشطيبات للاعتماد. يوقّع المصمم على اللوحة قبل بدء الإنتاج، فيُصنع ما رُسم بالضبط."
              }
            </p>
            <dl className={"facts vert spec"}>
              <div>
                <dt>{"اللوحة"}</dt>
                <dd>{"A-23"}</dd>
              </div>
              <div>
                <dt>{"المقياس"}</dt>
                <dd>{"1:10"}</dd>
              </div>
              <div>
                <dt>{"تاريخ الإصدار"}</dt>
                <dd>{"9 نوفمبر 2026"}</dd>
              </div>
            </dl>
            <div
              className={
                "actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
              }
            >
              <a className={"link"} href={"/ar/process"}>
                {"كيف نعمل"}
              </a>
              <a className={"link"} href={"/ar/contact"}>
                {"أرسل رسوماتك"}
              </a>
            </div>
          </div>
          <figure className={"s2"}>
            <div className={"ph sheet"} style={{ maxWidth: "2000px" }}>
              <img
                src={"/img/drawing-st35-sheet.webp"}
                srcSet={
                  "/img/w400/drawing-st35-sheet.webp 400w, /img/w800/drawing-st35-sheet.webp 800w, /img/w1400/drawing-st35-sheet.webp 1400w, /img/drawing-st35-sheet.webp 2000w"
                }
                sizes={"(max-width: 760px) 100vw, 52vw"}
                width={"2000"}
                height={"1299"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "لوحة رسم تنفيذي من كاليبرو لكرسي البار ST35: مسقط علوي وواجهة أمامية وجانبية بالأبعاد، ومنظور، وجدول اللوحة الخاص بكاليبرو بالمراجعات والملاحظات العامة وخانات الاعتماد وعنوان الرسم"
                }
              />
            </div>
            <figcaption className={"sheet-cap"}>
              <div className={"a"}>
                {
                  "رسم تنفيذي ST35، كرسي بار بارتفاع قابل للتعديل بين 750 و950 مم، على لوحة رسومات كاليبرو."
                }
              </div>
              <div className={"b"}>
                <a href={"/img/drawing-st35-sheet.webp"}>
                  {"افتح اللوحة بالحجم الكامل"}
                </a>
              </div>
            </figcaption>
          </figure>
        </div>
        <div className={"blk ed"}>
          <figure className={"s1"}>
            <div className={"ph sheet"} style={{ maxWidth: "752px" }}>
              <img
                src={"/img/sample-board-swivel-chair-flat.webp"}
                srcSet={
                  "/img/w400/sample-board-swivel-chair-flat.webp 400w, /img/sample-board-swivel-chair-flat.webp 752w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"
                }
                width={"752"}
                height={"1004"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "لوحة عيّنات خامات من كاليبرو لكرسي دوّار حسب الطلب: ثلاث عيّنات جلد بالأخضر الداكن والأزرق البترولي والأخضر، وعيّنة مربّعات أبيض وأسود، وقماش وسادة بلون بُنّي فاتح، كلٌّ برقمها ورمز تشطيبها، مع جدول اللوحة"
                }
              />
            </div>
            <figcaption className={"sheet-cap"}>
              <div className={"a"}>
                {"لوحة عيّنات لكرسي دوّار حسب الطلب لمكتب رئيسي في جبل علي."}
              </div>
              <div className={"b"}>
                <a href={"/img/sample-board-swivel-chair-flat.webp"}>
                  {"افتح اللوحة بالحجم الكامل"}
                </a>
              </div>
            </figcaption>
          </figure>
          <div className={"txt s1"}>
            <span className={"lbl"}>{"العيّنات"}</span>
            <h3 className={"title"}>{"تُعتمد باليد لا على الشاشة"}</h3>
            <p>
              {
                "تُثبَّت عيّنات الجلد والقماش والقشرة والمعدن على لوحة واحدة مع القطعة التي تخصّها، ويعتمدها المصمم قبل القطع الأول. وترافق اللوحة المعتمدة الطلبية إلى الورشة، ويُفحص المنتج مقابلها عند نقاط التوقف."
              }
            </p>
            <dl className={"facts vert spec"}>
              <div>
                <dt>{"القطعة"}</dt>
                <dd>{"كرسي دوّار حسب الطلب"}</dd>
              </div>
              <div>
                <dt>{"العيّنات"}</dt>
                <dd>{"ثلاثة جلود وقماش وتشطيب معدني"}</dd>
              </div>
              <div>
                <dt>{"كل عيّنة"}</dt>
                <dd>{"مرقّمة مع رمز تشطيبها"}</dd>
              </div>
            </dl>
            <a className={"link"} href={"/ar/process"}>
              {"الخطوات الست"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
function SectionStudio() {
  return (
    <section
      className={"wrap tw:px-(--m) sec tw:py-(--sec)"}
      aria-labelledby={"studio-h"}
    >
      <div className={"blk"}>
        <figure className={"s1"}>
          <div className={"ph"} style={{ maxWidth: "960px" }}>
            <img
              src={"/img/workshop-development-section.webp"}
              srcSet={
                "/img/w400/workshop-development-section.webp 400w, /img/w800/workshop-development-section.webp 800w, /img/workshop-development-section.webp 960w"
              }
              sizes={"(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"}
              width={"960"}
              height={"1280"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "صورة بالأبيض والأسود لقسم التطوير في ورشة شريكة: لافتة Development Section فوق أبواب مطلية، وخلفها أنابيب فولاذية ورفوف"
              }
            />
          </div>
          <figcaption className={"sheet-cap"}>
            <div className={"a"}>{"قسم التطوير، ورشة شريكة، دبي."}</div>
            <div className={"b"}>{"تصوير: كاليبرو"}</div>
          </figcaption>
        </figure>
        <div className={"txt s2"}>
          <span className={"lbl"}>
            <b>{"( 05 )"}</b>
            {"الاستوديو"}
          </span>
          <h2 className={"title"} id={"studio-h"}>
            {"استوديو في دبي، وورش مدقَّقة في الإمارات"}
          </h2>
          <p>
            {
              "كاليبرو استوديو في دبي للأثاث حسب الطلب وأعمال النجارة وتجهيزات FF&E التعاقدية. نأخذ رسومات المصمم ونسلّمها قطعاً منفَّذة: مفصَّلة في رسومات تنفيذية، معتمدة بالعيّنات، مصنوعة في ورش شريكة مدقَّقة في الإمارات، مركَّبة ومتابَعة بعد التسليم. لا تملك كاليبرو مصنعاً؛ بل تملك الرسومات والإشراف وفحوصات نقاط التوقف وقرار الإفراج."
            }
          </p>
          <dl className={"facts num tw:tabular-nums"}>
            <div>
              <dt>{"التأسيس"}</dt>
              <dd>{"2025، بخبرة فريق تتجاوز 18 عاماً"}</dd>
            </div>
            <div>
              <dt>{"الاستوديو"}</dt>
              <dd>{"شارع 47، منطقة جبل علي الصناعية، دبي"}</dd>
            </div>
            <div>
              <dt>{"الإنتاج"}</dt>
              <dd>{"ورش شريكة مدقَّقة في الإمارات"}</dd>
            </div>
            <div>
              <dt>{"لمن"}</dt>
              <dd>{"المهندسون المعماريون ومصممو الديكور وعملاؤهم"}</dd>
            </div>
          </dl>
          <div
            className={
              "actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
            }
          >
            <a className={"link"} href={"/ar/about"}>
              {"عن الاستوديو"}
            </a>
            <a className={"link"} href={"/production"} hrefLang={"en"}>
              {"كيف يُضبط الإنتاج"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
function SectionProc() {
  return (
    <section
      className={"wrap tw:px-(--m) sec tw:py-(--sec)"}
      style={{ paddingTop: "0" }}
      aria-labelledby={"proc-h"}
    >
      <div className={"full"}>
        <div className={"head-row"}>
          <div className={"s2"}>
            <span className={"lbl"}>
              <b>{"( 06 )"}</b>
              {"المنهجية"}
            </span>
            <h2 className={"title"} id={"proc-h"}>
              {"ست خطوات، ستة اعتمادات"}
            </h2>
          </div>
          <p className={"s1 soft tw:text-(color:--fg-2)"}>
            {"لا يُصنع شيء ولا يُستبدل شيء من دون موافقة المصمم الخطية."}
          </p>
        </div>
      </div>
      <div className={"track"} style={{ marginTop: "var(--blk)" }}>
        <ol className={"steps"}>
          <li>
            <span className={"idx"}>{"01"}</span>
            <h3>{"مراجعة الرسومات"}</h3>
            <p>
              {
                "ندرس رسوماتكم ومواصفاتكم وجدول الكميات، ونطرح الأسئلة قبل أن تتحول إلى مشكلات."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"02"}</span>
            <h3>{"الرسومات التنفيذية"}</h3>
            <p>{"تُفصَّل كل قطعة للإنتاج وتُعاد إليكم للاعتماد."}</p>
          </li>
          <li>
            <span className={"idx"}>{"03"}</span>
            <h3>{"العيّنات والنماذج الأولية"}</h3>
            <p>
              {"تُعتمد التشطيبات والأقمشة ونماذج القطع الحرجة قبل بدء الإنتاج."}
            </p>
          </li>
          <li>
            <span className={"idx"}>{"04"}</span>
            <h3>{"الإنتاج"}</h3>
            <p>{"في ورش شريكة مدقَّقة في الإمارات، تحت إشراف كاليبرو."}</p>
          </li>
          <li>
            <span className={"idx"}>{"05"}</span>
            <h3>{"ضبط الجودة"}</h3>
            <p>
              {
                "فحوصات عند نقاط التوقف مقابل الرسومات المعتمدة قبل مغادرة الورشة."
              }
            </p>
          </li>
          <li>
            <span className={"idx"}>{"06"}</span>
            <h3>{"التركيب"}</h3>
            <p>{"توصيل وتركيب وتسليم، ثم متابعة بعد إشغال المكان."}</p>
          </li>
        </ol>
      </div>
      <div className={"more"}>
        <span className={"small muted tw:text-(color:--fg-3)"}>
          {"تنتهي كل خطوة باعتماد موقَّع."}
        </span>
        <a className={"link"} href={"/ar/process"}>
          {"المنهجية بالتفصيل"}
        </a>
      </div>
    </section>
  );
}
function SectionSpec() {
  return (
    <section
      className={"wrap tw:px-(--m) sec tw:py-(--sec)"}
      style={{ paddingTop: "0" }}
      aria-labelledby={"spec-h"}
    >
      <div className={"blk"}>
        <figure className={"s1"}>
          <div className={"ph"} style={{ maxWidth: "960px" }}>
            <img
              src={"/img/beauport-armchair.webp"}
              srcSet={
                "/img/w400/beauport-armchair.webp 400w, /img/w800/beauport-armchair.webp 800w, /img/beauport-armchair.webp 960w"
              }
              sizes={"(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 22vw"}
              width={"960"}
              height={"1167"}
              loading={"lazy"}
              decoding={"async"}
              alt={
                "غرفة معيشة في مسكن ببيوبورت تاور، دبي مارينا: كرسي بذراعين بقماش شنيل داكن وطاولة جانبية رخامية وطاولة قهوة داكنة صنعتها كاليبرو وفق تصميم M-Studio، مع مصباح أرضي مقوّس أمام ستائر شفافة"
              }
            />
          </div>
          <figcaption className={"sheet-cap"}>
            <div className={"a"}>
              {"بيوبورت تاور، دبي مارينا. التصميم الداخلي "}
              <span lang={"en"}>{"M-Studio"}</span>
              {"، المقاعد والطاولات من كاليبرو."}
            </div>
            <div className={"b"}>{"تصوير: كاليبرو"}</div>
          </figcaption>
        </figure>
        <div className={"txt s2"}>
          <span className={"lbl"}>
            <b>{"( 07 )"}</b>
            {"للمهندسين المعماريين ومصممي الديكور"}
          </span>
          <h2 className={"title"} id={"spec-h"}>
            {"نيّة التصميم محميّة حتى آخر مليمتر"}
          </h2>
          <ul className={"ticks"}>
            <li>
              <span className={"idx"}>{"01"}</span>
              <span className={"t"}>
                {"جهة مسؤولية واحدة "}
                <span className={"muted tw:text-(color:--fg-3)"}>
                  {"من الرسومات التنفيذية حتى التسليم"}
                </span>
              </span>
            </li>
            <li>
              <span className={"idx"}>{"02"}</span>
              <span className={"t"}>
                {"عيّنات ونماذج أولية "}
                <span className={"muted tw:text-(color:--fg-3)"}>
                  {"تُعتمد قبل الإنتاج"}
                </span>
              </span>
            </li>
            <li>
              <span className={"idx"}>{"03"}</span>
              <span className={"t"}>
                {"هندسة القيمة "}
                <span className={"muted tw:text-(color:--fg-3)"}>
                  {"تُقدَّم لاعتمادكم ولا تُفترض"}
                </span>
              </span>
            </li>
            <li>
              <span className={"idx"}>{"04"}</span>
              <span className={"t"}>
                {"رسوماتكم تبقى سرّية "}
                <span className={"muted tw:text-(color:--fg-3)"}>
                  {"ويُنسب التصميم إليكم"}
                </span>
              </span>
            </li>
          </ul>
          <div
            className={
              "actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
            }
          >
            <a
              className={"link"}
              href={"/for/interior-designers"}
              hrefLang={"en"}
            >
              {"العمل مع كاليبرو"}
            </a>
            <a className={"link"} href={"/production"} hrefLang={"en"}>
              {"كيف يُضبط الإنتاج"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
function SectionFaq() {
  return (
    <section
      className={"wrap tw:px-(--m) sec tw:py-(--sec)"}
      style={{ paddingTop: "0" }}
      aria-labelledby={"faq-h"}
    >
      <div className={"grid tw:grid cols"}>
        <h2 className={"lbl"} id={"faq-h"} data-idx={"( 08 )"}>
          {"أسئلة يطرحها المصممون"}
        </h2>
        <div className={"bodycol faq-list"}>
          <details>
            <summary>{"هل تملك كاليبرو مصنعاً خاصاً بها؟"}</summary>
            <p>
              {
                "لا. تُنتج كاليبرو من خلال ورش شريكة مدقَّقة في الإمارات، تُختار لكل مشروع بحسب خاماته وحجمه. وتتولى كاليبرو الهندسة والرسومات التنفيذية وضبط الجودة والتوصيل والتركيب، وتبقى جهة المسؤولية الواحدة أمام العميل."
              }
            </p>
          </details>
          <details>
            <summary>{"هل تعملون وفق رسومات مصمم الديكور؟"}</summary>
            <p>
              {
                "نعم. تبدأ معظم المشاريع من رسومات المهندس المعماري أو مصمم الديكور ومواصفاته. تفصّل كاليبرو كل قطعة في رسومات تنفيذية وتعيدها للاعتماد قبل أن يُصنع أي شيء."
              }
            </p>
          </details>
          <details>
            <summary>{"ما أنواع المشاريع التي تنفّذها كاليبرو؟"}</summary>
            <p>
              {
                "مساكن خاصة وبنتهاوسات وفلل، واستقبالات المباني وأماكن العمل في دبي، منها إل بريمو، وصبحا – برج S، وجراند بلو تاور 1، ودبي هيلز فيروايز، ومكتب بمساحة 2,185 م² في فيجن تاور."
              }
            </p>
          </details>
          <details>
            <summary>{"أين يقع مقر كاليبرو؟"}</summary>
            <p>
              {
                "استوديو كاليبرو في شارع 47 بمنطقة جبل علي الصناعية في دبي، بموعد مسبق. الشركة هي كاليبرو لتجارة الأثاث م.م.ح، المرخّصة في المنطقة الحرة بعجمان (رخصة رقم 53390)."
              }
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

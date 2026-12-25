import FloatingContact from "./FloatingContact";
export default function Footer({ arabic, alternate, home }) {
  if (arabic) return <ArabicFooter alternate={alternate} />;
  return (
    <>
      <EnglishFooter alternate={alternate} home={home} />
      {home && <FloatingContact />}
    </>
  );
}
function EnglishFooter({ alternate, home }) {
  return (
    <footer className={"dark"}>
      <section
        className={"cta wrap tw:px-(--m)"}
        id={"contact"}
        aria-labelledby={"cta-h"}
      >
        <h2 id={"cta-h"} className={"display"}>
          {"Specify it."}
          <br />
          <em>{"We’ll make it."}</em>
        </h2>
        <div className={"grid tw:grid cta-row"}>
          <p>
            {
              "Send drawings, a BOQ or an early sketch. We reply with questions, an approach and a timeline."
            }
          </p>
          <div className={"acts"}>
            <a className={"btn ghost"} href={"https://wa.me/971586045588"}>
              {"WhatsApp"}
            </a>
            <a className={"btn ghost"} href={"mailto:info@calibro.ae"}>
              {"info@calibro.ae"}
            </a>
            <a className={"btn"} href={"/contact"}>
              {"Start a project"}
            </a>
          </div>
        </div>
      </section>
      <div className={"ftr wrap tw:px-(--m)"}>
        <div className={"grid tw:grid"}>
          <div className={"f1"}>
            <p className={"fh"}>{"Studio"}</p>
            <address>
              {home && <span className="fsub">factory</span>}
              {"47 Street, Jebel Ali Industrial Area"}
              <br />
              {"Dubai, United Arab Emirates"}
              <br />
              {"By appointment"}
              {home && (
                <>
                  <br />
                  <br />
                  <span className="fsub">Office</span>
                  {"Al Abraj Street, Bluebay Tower"}
                  <br />
                  {"Dubai, United Arab Emirates"}
                </>
              )}
              <br />
              <br />
              <a href={"tel:+971586045588"} dir={"ltr"}>
                {"+971 58 604 5588"}
              </a>
              <br />
              <a href={"mailto:info@calibro.ae"}>{"info@calibro.ae"}</a>
            </address>
          </div>
          <div className={"f2"}>
            <p className={"fh"}>{"Capabilities"}</p>
            <ul>
              <li>
                <a href={"/bespoke-furniture"}>{"Bespoke furniture"}</a>
              </li>
              <li>
                <a href={"/joinery"}>{"Joinery"}</a>
              </li>
              <li>
                <a href={"/ffe"}>{"Contract FF&E"}</a>
              </li>
              <li>
                <a href={"/value-engineering"}>{"Value engineering"}</a>
              </li>
              <li>
                <a href={"/delivery-installation"}>
                  {"Installation & aftercare"}
                </a>
              </li>
            </ul>
          </div>
          <div className={"f3"}>
            <p className={"fh"}>{"Projects"}</p>
            <ul>
              <li>
                <a href={"/projects/il-primo-penthouse"}>
                  {"Il Primo Penthouse"}
                </a>
              </li>
              <li>
                <a href={"/projects/grand-bleu-tower-1"}>
                  {"Grand Bleu Tower 1"}
                </a>
              </li>
              <li>
                <a href={"/projects/study-house"}>{"Study House"}</a>
              </li>
              <li>
                <a href={"/projects"}>{"All projects"}</a>
              </li>
            </ul>
          </div>
          <div className={"f4"}>
            <p className={"fh"}>{"Calibro"}</p>
            <ul>
              <li>
                <a href={"/process"}>{"Process"}</a>
              </li>
              <li>
                <a href={"/production"}>{"Production"}</a>
              </li>
              <li>
                <a href={"/about"}>{"Studio"}</a>
              </li>
              <li>
                <a href={"/for/interior-designers"}>{"For designers"}</a>
              </li>
              <li>
                <a href={"/insights"}>{"Journal"}</a>
              </li>
            </ul>
          </div>
          <div className={"f5"}>
            <p className={"fh"}>{"Clients"}</p>
            <ul>
              <li>
                <a href={"/workspace"}>{"Workspace sign-in"}</a>
              </li>
              <li>
                <a href={"/contact"}>{"Contact"}</a>
              </li>
              <li>
                <a href={alternate}>{"العربية"}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className={"legal"}>
          <span>
            {
              "© 2026 Calibro Furniture Trading FZE · Ajman Free Zone · Licence 53390"
            }
          </span>
          <span>
            <a href={"/privacy-policy"}>{"Privacy"}</a>
          </span>
        </div>
      </div>
      <p className={"giant"} aria-hidden={"true"}>
        {"Calibro"}
      </p>
    </footer>
  );
}

function ArabicFooter({ alternate }) {
  return (
    <footer className={"dark"}>
      <section
        className={"cta wrap tw:px-(--m)"}
        id={"contact"}
        aria-labelledby={"cta-h"}
      >
        <h2 id={"cta-h"} className={"display"}>
          {"حدِّد المواصفات."}
          <br />
          <em>{"ونحن نصنعها."}</em>
        </h2>
        <div className={"grid tw:grid cta-row"}>
          <p>
            {
              "أرسل الرسومات أو جدول الكميات أو حتى رسماً أولياً. نردّ عليك بالأسئلة ومنهجية التنفيذ والجدول الزمني."
            }
          </p>
          <div className={"acts"}>
            <a className={"btn ghost"} href={"https://wa.me/971586045588"}>
              {"واتساب"}
            </a>
            <a className={"btn ghost"} href={"mailto:info@calibro.ae"}>
              {"info@calibro.ae"}
            </a>
            <a className={"btn"} href={"/ar/contact"}>
              {"ابدأ مشروعاً"}
            </a>
          </div>
        </div>
      </section>
      <div className={"ftr wrap tw:px-(--m)"}>
        <div className={"grid tw:grid"}>
          <div className={"f1"}>
            <p className={"fh"}>{"الاستوديو"}</p>
            <address>
              {"شارع 47، منطقة جبل علي الصناعية"}
              <br />
              {"دبي، الإمارات العربية المتحدة"}
              <br />
              {"بموعد مسبق"}
              <br />
              <br />
              <a href={"tel:+971586045588"} dir={"ltr"}>
                {"+971 58 604 5588"}
              </a>
              <br />
              <a href={"mailto:info@calibro.ae"}>{"info@calibro.ae"}</a>
            </address>
          </div>
          <div className={"f2"}>
            <p className={"fh"}>{"الخدمات"}</p>
            <ul>
              <li>
                <a href={"/ar/bespoke-furniture"}>{"الأثاث حسب الطلب"}</a>
              </li>
              <li>
                <a href={"/ar/joinery"}>{"أعمال النجارة"}</a>
              </li>
              <li>
                <a href={"/ar/ffe"}>{"التأثيث والتجهيز"}</a>
              </li>
              <li>
                <a href={"/value-engineering"} hrefLang={"en"}>
                  {"هندسة القيمة"}
                </a>
              </li>
              <li>
                <a href={"/delivery-installation"} hrefLang={"en"}>
                  {"التركيب وخدمة ما بعد التسليم"}
                </a>
              </li>
            </ul>
          </div>
          <div className={"f3"}>
            <p className={"fh"}>{"المشاريع"}</p>
            <ul>
              <li>
                <a href={"/ar/projects/il-primo-penthouse"}>
                  {"بنتهاوس إل بريمو"}
                </a>
              </li>
              <li>
                <a href={"/ar/projects"}>{"جميع المشاريع"}</a>
              </li>
            </ul>
          </div>
          <div className={"f4"}>
            <p className={"fh"}>{"كاليبرو"}</p>
            <ul>
              <li>
                <a href={"/ar/process"}>{"المنهجية"}</a>
              </li>
              <li>
                <a href={"/production"} hrefLang={"en"}>
                  {"الإنتاج"}
                </a>
              </li>
              <li>
                <a href={"/ar/about"}>{"الاستوديو"}</a>
              </li>
              <li>
                <a href={"/insights"} hrefLang={"en"}>
                  {"المدوّنة"}
                </a>
              </li>
            </ul>
          </div>
          <div className={"f5"}>
            <p className={"fh"}>{"العملاء"}</p>
            <ul>
              <li>
                <a href={"/workspace"} hrefLang={"en"}>
                  {"تسجيل الدخول إلى مساحة العمل"}
                </a>
              </li>
              <li>
                <a href={"/ar/contact"}>{"اتصل بنا"}</a>
              </li>
              <li>
                <a href={alternate}>{"English"}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className={"legal"}>
          <span>
            {"© 2026 كاليبرو لتجارة الأثاث م.م.ح ("}
            <span lang={"en"}>{"Calibro Furniture Trading FZE"}</span>
            {") · المنطقة الحرة بعجمان · رخصة رقم 53390"}
          </span>
          <span>
            <a href={"/privacy-policy"} hrefLang={"en"}>
              {"الخصوصية"}
            </a>
          </span>
        </div>
      </div>
      <p className={"giant"} aria-hidden={"true"}>
        {"Calibro"}
      </p>
    </footer>
  );
}

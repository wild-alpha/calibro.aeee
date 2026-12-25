export default function Navbar({ arabic, active, alternate, home }) {
  const SiteHeader = arabic ? ArabicHeader : Header;
  const MobileMenu = arabic ? ArabicMenu : Menu;
  return (
    <>
      <a className="skip" href="#main">
        {arabic ? "الانتقال إلى المحتوى" : "Skip to content"}
      </a>
      <SiteHeader active={active} alternate={alternate} home={home} />
      <MobileMenu active={active} alternate={alternate} />
    </>
  );
}
function Header({ active, alternate, home }) {
  return (
    <header className={home ? "hdr film-under" : "hdr solid"} data-hdr={""}>
      <div className={"wrap tw:px-(--m)"}>
        <a
          className={"brand"}
          href={"/"}
          aria-label={"Calibro, home"}
          aria-current={active === "/" ? "page" : undefined}
        >
          {"Calibro"}
        </a>
        <nav className={"nav"} aria-label={"Primary"}>
          <a
            href={"/projects"}
            aria-current={active === "/projects" ? "page" : undefined}
          >
            {"Projects"}
          </a>
          <a
            href={"/bespoke-furniture"}
            aria-current={active === "/bespoke-furniture" ? "page" : undefined}
          >
            {"Bespoke furniture"}
          </a>
          <a
            href={"/joinery"}
            aria-current={active === "/joinery" ? "page" : undefined}
          >
            {"Joinery"}
          </a>
          <a
            href={"/ffe"}
            aria-current={active === "/ffe" ? "page" : undefined}
          >
            {"Contract FF&E"}
          </a>
          <a
            href={"/process"}
            aria-current={active === "/process" ? "page" : undefined}
          >
            {"Process"}
          </a>
          <a
            href={"/about"}
            aria-current={active === "/about" ? "page" : undefined}
          >
            {"Studio"}
          </a>
        </nav>
        <div className={"util"}>
          <a className={"ar"} href={alternate} hrefLang={"ar"} lang={"ar"}>
            {"العربية"}
          </a>
          <a
            className={"ws"}
            href={"/workspace"}
            aria-current={active === "/workspace" ? "page" : undefined}
          >
            {"Workspace"}
          </a>
          <a
            className={"cta-link"}
            href={"/contact"}
            aria-current={active === "/contact" ? "page" : undefined}
          >
            {"Start a project"}
          </a>
          <button
            className={"menu-btn"}
            aria-expanded={"false"}
            aria-controls={"mnav"}
            data-open={"Menu"}
            data-close={"Close"}
          >
            {"Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}

function Menu({ active, alternate }) {
  return (
    <nav className={"mnav"} id={"mnav"} aria-label={"Menu"}>
      <div className={"main"}>
        <a
          href={"/projects"}
          aria-current={active === "/projects" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 01 )"}</span>
          {"Projects"}
        </a>
        <a
          href={"/bespoke-furniture"}
          aria-current={active === "/bespoke-furniture" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 02 )"}</span>
          {"Bespoke furniture"}
        </a>
        <a
          href={"/joinery"}
          aria-current={active === "/joinery" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 03 )"}</span>
          {"Joinery"}
        </a>
        <a href={"/ffe"} aria-current={active === "/ffe" ? "page" : undefined}>
          <span className={"idx"}>{"( 04 )"}</span>
          {"Contract FF&E"}
        </a>
        <a
          href={"/process"}
          aria-current={active === "/process" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 05 )"}</span>
          {"Process"}
        </a>
        <a
          href={"/about"}
          aria-current={active === "/about" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 06 )"}</span>
          {"Studio"}
        </a>
      </div>
      <div className={"sub"}>
        <div>
          <span className={"lbl"}>{"Also"}</span>
          <ul>
            <li>
              <a
                href={"/value-engineering"}
                aria-current={
                  active === "/value-engineering" ? "page" : undefined
                }
              >
                {"Value engineering"}
              </a>
            </li>
            <li>
              <a
                href={"/delivery-installation"}
                aria-current={
                  active === "/delivery-installation" ? "page" : undefined
                }
              >
                {"Installation & aftercare"}
              </a>
            </li>
            <li>
              <a
                href={"/production"}
                aria-current={active === "/production" ? "page" : undefined}
              >
                {"Production"}
              </a>
            </li>
            <li>
              <a
                href={"/for/interior-designers"}
                aria-current={
                  active === "/for/interior-designers" ? "page" : undefined
                }
              >
                {"For interior designers"}
              </a>
            </li>
            <li>
              <a
                href={"/insights"}
                aria-current={active === "/insights" ? "page" : undefined}
              >
                {"Journal"}
              </a>
            </li>
            <li>
              <a
                href={"/workspace"}
                aria-current={active === "/workspace" ? "page" : undefined}
              >
                {"Workspace"}
              </a>
            </li>
            <li>
              <a
                href={"/contact"}
                aria-current={active === "/contact" ? "page" : undefined}
              >
                {"Contact"}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <span className={"lbl"}>{"Studio"}</span>
          <address>
            {"47 Street, Jebel Ali Industrial Area"}
            <br />
            {"Dubai, United Arab Emirates"}
            <br />
            {"By appointment"}
            <br />
            <a href={"tel:+971586045588"} dir={"ltr"}>
              {"+971 58 604 5588"}
            </a>
            <br />
            <a href={"mailto:info@calibro.ae"}>{"info@calibro.ae"}</a>
          </address>
        </div>
        <div>
          <span className={"lbl"}>{"Language"}</span>
          <ul>
            <li>
              <a href={alternate} lang={"ar"} hrefLang={"ar"}>
                {"العربية"}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={"mfoot small"}>
        <span>{"Exactly as drawn."}</span>
        <span>{"Calibro Furniture Trading FZE · Jebel Ali, Dubai"}</span>
      </div>
    </nav>
  );
}

function ArabicHeader({ active, alternate, home }) {
  return (
    <header className={home ? "hdr film-under" : "hdr solid"} data-hdr={""}>
      <div className={"wrap tw:px-(--m)"}>
        <a
          className={"brand"}
          href={"/ar"}
          aria-label={"كاليبرو، الصفحة الرئيسية"}
          aria-current={active === "/ar" ? "page" : undefined}
        >
          {"Calibro"}
        </a>
        <nav className={"nav"} aria-label={"التنقّل الرئيسي"}>
          <a
            href={"/ar/projects"}
            aria-current={active === "/ar/projects" ? "page" : undefined}
          >
            {"المشاريع"}
          </a>
          <a
            href={"/ar/bespoke-furniture"}
            aria-current={
              active === "/ar/bespoke-furniture" ? "page" : undefined
            }
          >
            {"الأثاث حسب الطلب"}
          </a>
          <a
            href={"/ar/joinery"}
            aria-current={active === "/ar/joinery" ? "page" : undefined}
          >
            {"أعمال النجارة"}
          </a>
          <a
            href={"/ar/ffe"}
            aria-current={active === "/ar/ffe" ? "page" : undefined}
          >
            {"التأثيث والتجهيز"}
          </a>
          <a
            href={"/ar/process"}
            aria-current={active === "/ar/process" ? "page" : undefined}
          >
            {"المنهجية"}
          </a>
          <a
            href={"/ar/about"}
            aria-current={active === "/ar/about" ? "page" : undefined}
          >
            {"الاستوديو"}
          </a>
        </nav>
        <div className={"util"}>
          <a className={"en"} href={alternate} hrefLang={"en"} lang={"en"}>
            {"English"}
          </a>
          <a className={"ws"} href={"/workspace"} hrefLang={"en"}>
            {"مساحة العمل"}
          </a>
          <a
            className={"cta-link"}
            href={"/ar/contact"}
            aria-current={active === "/ar/contact" ? "page" : undefined}
          >
            {"ابدأ مشروعاً"}
          </a>
          <button
            className={"menu-btn"}
            aria-expanded={"false"}
            aria-controls={"mnav"}
            data-open={"القائمة"}
            data-close={"إغلاق"}
          >
            {"القائمة"}
          </button>
        </div>
      </div>
    </header>
  );
}

function ArabicMenu({ active, alternate }) {
  return (
    <nav className={"mnav"} id={"mnav"} aria-label={"القائمة"}>
      <div className={"main"}>
        <a
          href={"/ar/projects"}
          aria-current={active === "/ar/projects" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 01 )"}</span>
          {"المشاريع"}
        </a>
        <a
          href={"/ar/bespoke-furniture"}
          aria-current={active === "/ar/bespoke-furniture" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 02 )"}</span>
          {"الأثاث حسب الطلب"}
        </a>
        <a
          href={"/ar/joinery"}
          aria-current={active === "/ar/joinery" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 03 )"}</span>
          {"أعمال النجارة"}
        </a>
        <a
          href={"/ar/ffe"}
          aria-current={active === "/ar/ffe" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 04 )"}</span>
          {"التأثيث والتجهيز"}
        </a>
        <a
          href={"/ar/process"}
          aria-current={active === "/ar/process" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 05 )"}</span>
          {"المنهجية"}
        </a>
        <a
          href={"/ar/about"}
          aria-current={active === "/ar/about" ? "page" : undefined}
        >
          <span className={"idx"}>{"( 06 )"}</span>
          {"الاستوديو"}
        </a>
      </div>
      <div className={"sub"}>
        <div>
          <span className={"lbl"}>{"أيضاً"}</span>
          <ul>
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
            <li>
              <a href={"/production"} hrefLang={"en"}>
                {"الإنتاج"}
              </a>
            </li>
            <li>
              <a href={"/insights"} hrefLang={"en"}>
                {"المدوّنة"}
              </a>
            </li>
            <li>
              <a href={"/workspace"} hrefLang={"en"}>
                {"مساحة العمل"}
              </a>
            </li>
            <li>
              <a
                href={"/ar/contact"}
                aria-current={active === "/ar/contact" ? "page" : undefined}
              >
                {"اتصل بنا"}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <span className={"lbl"}>{"الاستوديو"}</span>
          <address>
            {"شارع 47، منطقة جبل علي الصناعية"}
            <br />
            {"دبي، الإمارات العربية المتحدة"}
            <br />
            {"بموعد مسبق"}
            <br />
            <a href={"tel:+971586045588"} dir={"ltr"}>
              {"+971 58 604 5588"}
            </a>
            <br />
            <a href={"mailto:info@calibro.ae"}>{"info@calibro.ae"}</a>
          </address>
        </div>
        <div>
          <span className={"lbl"}>{"اللغة"}</span>
          <ul>
            <li>
              <a href={alternate} lang={"en"} hrefLang={"en"}>
                {"English"}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={"mfoot small"}>
        <span>{"كما رُسم تماماً."}</span>
        <span>
          <span lang={"en"}>{"Calibro Furniture Trading FZE"}</span>
          {" · جبل علي، دبي"}
        </span>
      </div>
    </nav>
  );
}

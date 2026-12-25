export default function HeroSection() {
  return (
    <section className={"page-hero wrap tw:px-(--m)"} aria-labelledby={"h1"}>
      <div className={"grid tw:grid"}>
        <nav aria-label={"Breadcrumb"}>
          <ol className={"crumbs"}>
            <li>
              <a href={"/"}>{"Home"}</a>
            </li>
            <li aria-current={"page"}>{"Privacy policy"}</li>
          </ol>
        </nav>
        <h1 className={"h-page"} id={"h1"}>
          {"Privacy policy"}
        </h1>
        <p className={"answer"}>
          {
            'This policy explains how Calibro Furniture Trading FZE ("Calibro") handles the personal data you send through calibro.ae and Calibro Workspace. It is written to comply with UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data.'
          }
        </p>
      </div>
    </section>
  );
}

export const metadata = {
  title: "Page not found | Calibro",
  description:
    "The page you asked for is not here. Find Calibro's projects, capabilities and contact details.",
  robots: "noindex",
  alternates: {
    languages: {},
  },
  twitter: {},
};

export default function NotFound() {
  return (
    <>
      <link
        rel={"preload"}
        href={"/assets/fonts/TWKLausanne-400.woff2"}
        as={"font"}
        type={"font/woff2"}
        crossOrigin={""}
      />
      <link
        rel={"preload"}
        href={"/assets/fonts/TWKLausanne-300.woff2"}
        as={"font"}
        type={"font/woff2"}
        crossOrigin={""}
      />
      <link
        rel={"preload"}
        href={"/assets/fonts/TWKLausanne-500.woff2"}
        as={"font"}
        type={"font/woff2"}
        crossOrigin={""}
      />
      <main id={"main"}>
        <section
          className={"page-hero wrap tw:px-(--m)"}
          aria-labelledby={"h1"}
        >
          <div className={"grid tw:grid"}>
            <h1 className={"h-page"} id={"h1"}>
              {"Page not found"}
            </h1>
            <p className={"answer"}>
              {
                "The page you asked for is not here. It may have moved when the site was rebuilt. The pages most people are looking for are below, or send the studio a note and we will point you to the right place."
              }
            </p>
            <div
              className={
                "side actions tw:flex tw:flex-wrap tw:items-baseline tw:gap-(--gap)"
              }
            >
              <a className={"btn"} href={"/"}>
                {"Home"}
              </a>
            </div>
          </div>
          <dl className={"facts"}>
            <div>
              <dt>{"Projects"}</dt>
              <dd>
                <a className={"link"} href={"/projects"}>
                  {"All projects"}
                </a>
              </dd>
            </div>
            <div>
              <dt>{"Capabilities"}</dt>
              <dd>
                <a className={"link"} href={"/bespoke-furniture"}>
                  {"Bespoke furniture"}
                </a>
                {", "}
                <a className={"link"} href={"/joinery"}>
                  {"joinery"}
                </a>
                {", "}
                <a className={"link"} href={"/ffe"}>
                  {"contract FF&E"}
                </a>
              </dd>
            </div>
            <div>
              <dt>{"How we work"}</dt>
              <dd>
                <a className={"link"} href={"/process"}>
                  {"The six steps"}
                </a>
              </dd>
            </div>
            <div>
              <dt>{"Contact"}</dt>
              <dd>
                <a className={"link"} href={"/contact"}>
                  {"Send your drawings"}
                </a>
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </>
  );
}

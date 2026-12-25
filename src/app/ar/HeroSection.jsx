export default function HeroSection() {
  return (
    <section className={"hero"} aria-labelledby={"h1"}>
      <picture>
        <source
          media={"(max-width: 760px)"}
          srcSet={"/video/hero-poster-portrait.webp"}
          width={"608"}
          height={"1080"}
        />
        <img
          className={"poster"}
          src={"/video/hero-poster.webp"}
          srcSet={
            "/video/w400/hero-poster.webp 400w, /video/w800/hero-poster.webp 800w, /video/w1400/hero-poster.webp 1400w, /video/hero-poster.webp 1920w"
          }
          sizes={"100vw"}
          width={"1920"}
          height={"1080"}
          alt={
            "لقطة من فيلم كاليبرو: شخص وحيد يعبر قاعة خرسانية تغمرها الشمس، والضوء يرسم خطاً قاطعاً على الأرض"
          }
          fetchPriority={"high"}
          decoding={"async"}
        />
      </picture>
      <video
        muted
        loop
        playsInline
        preload={"none"}
        aria-hidden={"true"}
        tabIndex={"-1"}
        data-src={"/video/hero-desktop.mp4"}
        data-src-mobile={"/video/hero-mobile.mp4"}
        data-src-av1={"/video/hero-desktop-av1.mp4"}
        data-src-mobile-av1={"/video/hero-mobile-av1.mp4"}
      ></video>
      <div className={"hero-text"}>
        <p className={"display"}>{"كما رُسم تماماً."}</p>
        <h1 id={"h1"}>
          {"أثاث حسب الطلب وأعمال نجارة وتجهيزات FF&E تعاقدية في دبي"}
        </h1>
        <a className={"link"} href={"/ar/projects"}>
          {"شاهد المشاريع"}
        </a>
      </div>
    </section>
  );
}

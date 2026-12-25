const action =
  "tw:inline-flex tw:items-center tw:justify-center tw:whitespace-nowrap tw:uppercase tw:tracking-[0.035em] tw:text-[clamp(10px,0.51vw,13px)] tw:leading-[1.3] tw:min-h-[clamp(34px,1.95vw,50px)] tw:max-[1001px]:min-h-[44px] tw:focus-visible:outline-2 tw:focus-visible:outline-offset-4 tw:focus-visible:outline-white";

const button =
  action +
  " tw:border tw:border-solid tw:font-medium tw:px-[clamp(15px,1.06vw,30px)] tw:max-[769px]:px-[12px] tw:max-[371px]:px-[8px] tw:max-[371px]:text-[9px] tw:motion-safe:transition-colors tw:duration-200";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="h1"
      className="hero tw:relative tw:flex tw:h-auto! tw:min-h-svh! tw:items-end tw:overflow-hidden tw:bg-[#17120f] tw:px-(--m) tw:pt-[max(120px,var(--hdr))] tw:pb-[clamp(56px,5vw,130px)] tw:max-[769px]:pt-[100px] tw:max-[769px]:pb-[calc(24px+env(safe-area-inset-bottom))] tw:before:hidden! tw:after:hidden!"
    >
      <picture>
        <source
          media="(max-width: 760px)"
          srcSet="/video/hero-poster-portrait.webp"
          width={608}
          height={1080}
        />
        <img
          className="poster tw:absolute tw:inset-0 tw:h-full! tw:w-full tw:object-cover"
          src="/video/hero-poster.webp"
          srcSet="/video/w400/hero-poster.webp 400w, /video/w800/hero-poster.webp 800w, /video/w1400/hero-poster.webp 1400w, /video/hero-poster.webp 1920w"
          sizes="100vw"
          width={1920}
          height={1080}
          alt="Still from Calibro's film: a lone figure crosses a sunlit concrete hall, the light cutting a hard diagonal across the floor"
          fetchPriority="high"
          decoding="async"
        />
      </picture>

      {/* The existing site script selects the source and adds .on during playback. */}
      <video
        className="tw:absolute tw:inset-0 tw:h-full! tw:w-full tw:object-cover tw:opacity-0 tw:transition-opacity tw:duration-900 tw:[&.on]:opacity-100"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        data-src="/video/hero-desktop.mp4"
        data-src-mobile="/video/hero-mobile.mp4"
        data-src-av1="/video/hero-desktop-av1.mp4"
        data-src-mobile-av1="/video/hero-mobile-av1.mp4"
      />

      <div
        aria-hidden="true"
        className="tw:pointer-events-none tw:absolute tw:inset-x-0 tw:top-0 tw:h-[calc(var(--hdr)*2)] tw:bg-[linear-gradient(to_bottom,rgba(15,15,15,0.6),rgba(15,15,15,0.45)_50%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="tw:pointer-events-none tw:absolute tw:inset-x-0 tw:bottom-0 tw:h-1/2 tw:max-[1001px]:h-[76%] tw:bg-[linear-gradient(to_top,rgba(9,9,9,0.82),rgba(9,9,9,0.42)_47%,transparent)]"
      />

      <div className="tw:relative tw:z-2 tw:grid tw:w-full tw:grid-cols-1 tw:items-start tw:text-(--bone) tw:min-[1001px]:grid-cols-[minmax(0,1fr)_42%]">
        <p className="tw:col-span-full tw:mb-[clamp(15px,1.18vw,32px)]! tw:text-[clamp(44px,3.9vw,100px)]! tw:leading-none! tw:tracking-[-0.045em] tw:max-[769px]:text-[clamp(30px,9.6vw,54px)]!">
          Exactly as drawn.
        </p>
        <h1
          id="h1"
          className="tw:text-[clamp(24px,1.94vw,50px)]! tw:leading-[1.08]! tw:tracking-[-0.028em]! tw:max-[769px]:text-[clamp(16px,5.4vw,26px)]!"
        >
          <span className="tw:block">Custom Furniture Manufacturer</span>{" "}
          <span className="tw:block">&amp; Contract FF&amp;E in Dubai</span>
        </h1>

        <p className="tw:mt-[16px]! tw:max-w-[48ch] tw:text-[clamp(12px,0.68vw,17px)]! tw:leading-[1.4] tw:text-balance tw:min-[1001px]:mt-0! tw:min-[1001px]:max-w-full tw:min-[1001px]:justify-self-end tw:min-[1001px]:text-right">
          Made in Jebel Ali factory for homes, villas, hotels and offices across
          the UAE.
        </p>

        <div className="tw:col-span-full tw:mt-[clamp(28px,2.45vw,64px)] tw:flex tw:flex-wrap tw:items-center tw:gap-[clamp(12px,0.85vw,22px)] tw:max-[769px]:mt-[22px] tw:max-[769px]:w-[min(100%-40px,345px)] tw:max-[769px]:gap-x-[10px] tw:max-[769px]:gap-y-[4px] tw:max-[371px]:gap-x-[6px]">
          <a
            href="/contact"
            className={`${button} tw:border-white tw:bg-(--white) tw:text-(--ink)! tw:hover:bg-transparent tw:hover:text-white!`}
          >
            Get a quote
          </a>
          <a
            href="https://wa.me/971586045588?text=Hello%20Calibro%2C%20I%27d%20like%20to%20share%20a%20photo%20for%20a%20furniture%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} tw:border-white/45 tw:text-white! tw:hover:bg-white tw:hover:text-(--ink)!`}
          >
            WhatsApp a photo
          </a>
          <a
            href="/projects"
            className={`${action} tw:gap-[0.72em] tw:font-normal tw:hover:underline! tw:underline-offset-4 tw:max-[769px]:basis-full tw:max-[769px]:justify-start`}
          >
            <span aria-hidden="true">+</span> See the projects
          </a>
        </div>
      </div>
    </section>
  );
}

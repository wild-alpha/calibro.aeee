export default function BespokeFurnitureLayout({ children }) {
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
      <link
        rel={"preload"}
        href={"/img/ilprimo-living.webp"}
        as={"image"}
        imageSrcSet={
          "/img/w400/ilprimo-living.webp 400w, /img/w800/ilprimo-living.webp 800w, /img/w1400/ilprimo-living.webp 1400w, /img/ilprimo-living.webp 2400w"
        }
        imageSizes={"(max-width: 760px) 100vw, 82vw"}
        fetchPriority={"high"}
      />
      {children}
    </>
  );
}

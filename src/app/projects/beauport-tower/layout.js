export default function ProjectsBeauportTowerLayout({ children }) {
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
        href={"/img/beauport-living.webp"}
        as={"image"}
        imageSrcSet={
          "/img/w400/beauport-living.webp 400w, /img/w800/beauport-living.webp 800w, /img/beauport-living.webp 1080w"
        }
        imageSizes={"(max-width: 760px) 100vw, 52vw"}
        fetchPriority={"high"}
      />
      {children}
    </>
  );
}

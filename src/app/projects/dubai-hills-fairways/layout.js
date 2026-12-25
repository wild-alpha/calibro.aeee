export default function ProjectsDubaiHillsFairwaysLayout({ children }) {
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
        href={"/img/dubaihills-living.webp"}
        as={"image"}
        imageSrcSet={
          "/img/w400/dubaihills-living.webp 400w, /img/w800/dubaihills-living.webp 800w, /img/dubaihills-living.webp 1080w"
        }
        imageSizes={"(max-width: 760px) 100vw, 52vw"}
        fetchPriority={"high"}
      />
      {children}
    </>
  );
}

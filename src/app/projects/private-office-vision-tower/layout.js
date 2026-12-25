export default function ProjectsPrivateOfficeVisionTowerLayout({ children }) {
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
        href={"/img/office-vision.webp"}
        as={"image"}
        imageSrcSet={
          "/img/w400/office-vision.webp 400w, /img/w800/office-vision.webp 800w, /img/w1400/office-vision.webp 1400w, /img/office-vision.webp 1874w"
        }
        imageSizes={"(max-width: 760px) 100vw, 82vw"}
        fetchPriority={"high"}
      />
      {children}
    </>
  );
}

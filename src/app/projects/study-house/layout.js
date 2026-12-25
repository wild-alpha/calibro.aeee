export default function ProjectsStudyHouseLayout({ children }) {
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
        href={"/img/studyhouse-cinema-2560.webp"}
        as={"image"}
        imageSrcSet={
          "/img/w400/studyhouse-cinema-2560.webp 400w, /img/w800/studyhouse-cinema-2560.webp 800w, /img/w1400/studyhouse-cinema-2560.webp 1400w, /img/studyhouse-cinema-2560.webp 2560w"
        }
        imageSizes={"(max-width: 760px) 100vw, 82vw"}
        fetchPriority={"high"}
      />
      {children}
    </>
  );
}

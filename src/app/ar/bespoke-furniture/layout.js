export default function ArBespokeFurnitureLayout({ children }) {
  return (
    <>
      <link
        rel={"preload"}
        href={"/assets/fonts/ReadexPro-VF-ar.woff2"}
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
      {children}
    </>
  );
}

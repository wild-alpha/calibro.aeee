import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import { navigationFor } from "./Components/navigation";
import ArabicDocument from "./ar/ArabicDocument";
import { headers } from "next/headers";
import "./globals.css";
import Script from "next/script";

export const metadata = {
  metadataBase: new URL("https://calibro.ae"),
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
};

export const viewport = { themeColor: "#FAFAFA" };

export default async function RootLayout({ children }) {
  const requestHeaders = await headers();
  const nav = navigationFor(requestHeaders.get("x-calibro-path") || "");
  const content = (
    <>
      <Navbar {...nav} />
      {children}
      <Footer {...nav} />
    </>
  );
  const nonce = requestHeaders.get("x-nonce") || undefined;
  return (
    <html lang="en-AE" dir="ltr">
      <body>
        {nav.arabic ? (
          <div lang="ar-AE" dir="rtl">
            <link
              rel="stylesheet"
              href="/assets/arabic.0661a5b000.css"
              precedence="arabic"
            />
            <ArabicDocument />
            {content}
          </div>
        ) : (
          content
        )}
        <Script
          nonce={nonce}
          src="/assets/site.b52d40a6a2.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

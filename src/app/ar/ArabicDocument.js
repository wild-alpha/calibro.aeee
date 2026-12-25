"use client";
import { useLayoutEffect } from "react";

// The shared static root defaults to English. Set document direction before
// the original afterInteractive script reads it for the carousel and form.
export default function ArabicDocument() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = "ar-AE";
    root.dir = "rtl";
    return () => {
      root.lang = "en-AE";
      root.dir = "ltr";
    };
  }, []);
  return null;
}

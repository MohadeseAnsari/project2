import localFont from "next/font/local";

/**
 * IRANSans Web — local self-hosted family (weights 300/400/500/700).
 * Files live in /public/fonts/iransans/*.woff2 (see README there).
 * Fallback: Vazirmatn Variable (self-hosted via @fontsource-variable/vazirmatn)
 * declared in --font-sans (src/styles/tokens.css).
 */
export const iransans = localFont({
  src: [
    {
      path: "../../public/fonts/iransans/IRANSans-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/iransans/IRANSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/iransans/IRANSans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/iransans/IRANSans-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-iransans",
  display: "swap",
  // All four weights are small (~30KB woff2) and load with font-display: swap via CSS.
  // Preloading every face triggered unused-preload console warnings; on-demand loading keeps the console clean.
  preload: false,
  fallback: ["Vazirmatn Variable", "Vazirmatn", "Segoe UI", "Tahoma", "Arial", "sans-serif"],
});

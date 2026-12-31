import localFont from "next/font/local";

export const barlow = localFont({
  src: [
    { path: "./barlow-400.woff2", weight: "400" },
    { path: "./barlow-600.woff2", weight: "600" },
    { path: "./barlow-700.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-barlow",
});

import localFont from "next/font/local";

export const barlow = localFont({
  src: "../assets/fonts/BarlowCondensed-Bold.woff2",
  weight: "700",
  variable: "--font-barlow",
  display: "swap",
});

export const dmSans = localFont({
  src: [
    { path: "../assets/fonts/DMSans-Regular.woff2", weight: "400" },
    { path: "../assets/fonts/DMSans-Bold.woff2", weight: "700" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

export const dmMono = localFont({
  src: "../assets/fonts/DMMono-Regular.woff2",
  weight: "400",
  variable: "--font-dm-mono",
  display: "swap",
  preload: false,
});

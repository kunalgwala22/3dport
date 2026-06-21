import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

// Display face: warm, high-contrast editorial serif — carries the
// cinematic/emotional weight of the huge stacked name.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// Body / UI face: quiet, precise grotesk for taglines, labels, controls.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Muskan Gwala — Full Stack PHP & Drupal Developer",
  description:
    "Portfolio of Muskan Gwala — Senior Software Engineer specializing in Drupal 8-11, Laravel, Yii2, and high-performance CMS solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}

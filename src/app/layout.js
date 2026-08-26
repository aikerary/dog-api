import { Nunito, PT_Serif } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const ptSerif = PT_Serif({
  variable: "--font-pt-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Dog API Playground",
  description:
    "A modular API playground for the Dog API, themed with Matsu and animated with Motion.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${nunito.variable} ${ptSerif.variable} antialiased relative font-sans`}
      >
        <div className="texture" />
        {children}
      </body>
    </html>
  );
}

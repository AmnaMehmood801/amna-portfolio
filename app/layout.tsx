import type { Metadata } from "next";
import "./globals.css";
import { Lora, Instrument_Sans } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});
export const metadata: Metadata = {
  title: "Amna Mehmood | Portfolio",
  description:
    "Portfolio of Amna Mehmood, BSCS student working on UI/UX and front-end development.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lora.variable} ${instrument.variable}`}>
      <body className="flex min-h-screen flex-col">
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          precedence="default"
        />
        <div
          className="orb"
          style={{ width: 44, height: 44, left: "2%", top: "55%" }}
        />
        <div
          className="orb"
          style={{
            width: 120,
            height: 120,
            right: -50,
            top: "70%",
            animationDelay: "-2s",
          }}
        />
        <Nav />

        <div className="flex-1">{children}</div>

        <Footer />
      </body>
    </html>
  );
}

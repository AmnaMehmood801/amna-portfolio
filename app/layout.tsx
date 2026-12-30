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
  description: "Amna Mehmood ki portfolio website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lora.variable} ${instrument.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Nav />

        <div className="flex-1">{children}</div>

        <Footer />
      </body>
    </html>
  );
}

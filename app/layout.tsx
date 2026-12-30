import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Lora, Instrument_Sans } from "next/font/google";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});
export const metadata: Metadata = {
  title: "Amna Mehmood | Portfolio",
  description: "Amna Mehmood ki portfolio website",
};

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lora.variable} ${instrument.variable}`}>
      <body className="flex min-h-screen flex-col">
        <nav className="flex gap-6 border-b p-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1">{children}</div>

        <footer className="border-t p-4 text-sm">© Amna Mehmood</footer>
      </body>
    </html>
  );
}

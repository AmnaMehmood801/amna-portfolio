"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 px-8 py-4">
      <Link href="/" className="font-heading text-2xl text-accent">
        AM
      </Link>

      <nav className="flex flex-wrap gap-6 rounded-full bg-white px-6 text-sm">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`border-b-2 py-2 ${active ? "border-accent text-accent" : "border-transparent"}`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/contact"
        className="rounded-lg bg-ink px-4 py-2 text-sm text-white"
      >
        Start a project
      </Link>
    </header>
  );
}

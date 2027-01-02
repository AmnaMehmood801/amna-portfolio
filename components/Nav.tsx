"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="topnav d">
      <Link className="logo" href="/" aria-label="Amna Mehmood, home">
        AM
      </Link>
      <div className="links">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={active ? "on" : ""}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
      <Link className="btn dark" href="/contact">
        Start a project
      </Link>
    </nav>
  );
}

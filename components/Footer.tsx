import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-8 border-t border-soft bg-paper px-8 py-10 text-sm">
      <div>
        <p className="font-heading text-2xl text-accent">AM</p>
        <p className="mt-2">© 2026 Amna Mehmood</p>
      </div>

      <div className="flex flex-wrap gap-16">
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Explore</p>
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Services</p>
          <p>UI/UX</p>
          <p>Web</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Contact</p>
          <Link href="/contact">Email</Link>
          <Link href="/contact">WhatsApp</Link>
        </div>
      </div>
    </footer>
  );
}

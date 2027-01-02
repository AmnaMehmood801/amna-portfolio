import Link from "next/link";
import { site } from "@/data/site";

const social = [
  {
    label: "GitHub",
    href: site.github,
    icon: "fa-brands fa-github",
    color: "#181717",
  },
  {
    label: "LinkedIn",
    href: site.linkedin,
    icon: "fa-brands fa-linkedin",
    color: "#0a66c2",
  },
  {
    label: "WhatsApp",
    href: site.whatsapp,
    icon: "fa-brands fa-whatsapp",
    color: "#25d366",
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    icon: "fa-solid fa-envelope",
    color: "#ea4335",
  },
].filter((item) => item.href);

export default function Footer() {
  return (
    <>
      <footer className="foot">
        <div className="fgrid">
          <div>
            <Link className="logo" href="/">
              AM
            </Link>
            <p className="mt-3">
              I design and build clean, easy-to-use websites and interfaces.
            </p>
            <div className="social">
              {social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target="_blank"
                  rel="noopener"
                >
                  <i
                    className={item.icon}
                    style={{ color: item.color }}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/projects">Projects</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li>Brand design</li>
              <li>UI/UX design</li>
              <li>Web development</li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <Link href="/contact">Send a message</Link>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="copy">
          <span>© 2027 Amna Mehmood. All rights reserved.</span>
          <a href="#">Back to top ↑</a>
        </div>
      </footer>
      <div className="mark" aria-hidden="true">
        Amna Mehmood
      </div>
    </>
  );
}

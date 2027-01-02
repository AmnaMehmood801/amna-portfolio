/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Services from "@/components/Services";
import { projects } from "@/data/projects";

const tools = [
  {
    name: "Figma",
    icon: "fa-figma",
    left: "46%",
    top: "12%",
    color: "#a259ff",
  },
  { name: "HTML", icon: "fa-html5", left: "52%", top: "42%", color: "#e34f26" },
  {
    name: "CSS",
    icon: "fa-css3-alt",
    left: "45%",
    top: "72%",
    color: "#1572b6",
  },
  {
    name: "JavaScript",
    icon: "fa-js",
    left: "91%",
    top: "10%",
    color: "#c9a800",
  },
  {
    name: "WordPress",
    icon: "fa-wordpress",
    left: "93%",
    top: "40%",
    color: "#21759b",
  },
];

export default function Home() {
  return (
    <main className="d">
      <section className="hero">
        <div className="text motion-safe:animate-rise">
          <h1>
            Design Better <span>Faster Smarter</span>
          </h1>
          <p>
            I’m Amna Mehmood. I design and build clean websites and interfaces
            while training as a product engineer.
          </p>
          <div className="actions">
            <Link className="btn dark" href="/projects">
              View projects
            </Link>
            <Link className="btn" href="/contact">
              Get in touch
            </Link>
          </div>
          <div className="stats">
            <div>
              <b>3rd</b>
              <small>BSCS semester</small>
            </div>
            <div>
              <b>{projects.length}</b>
              <small>Projects to explore</small>
            </div>
          </div>
        </div>
        <img className="photo" src="/amna.png" alt="Amna Mehmood" />
        <div className="tools">
          {tools.map((tool, i) => (
            <span
              key={tool.name}
              className="tool"
              title={tool.name}
              style={{
                left: tool.left,
                top: tool.top,
                color: tool.color,
                animationDelay: `${i * -0.8}s`,
              }}
            >
              <i className={`fa-brands ${tool.icon}`} aria-hidden="true" />
            </span>
          ))}
        </div>
        <Link className="card" href="/contact">
          <span>
            <strong>Available for projects</strong>
            <small>Share a few details, and I’ll get back to you.</small>
          </span>
          <span className="arrow">↗</span>
        </Link>
      </section>

      <section className="about">
        <div className="pic">
          <img src="/amna.png" alt="Amna Mehmood" />
          <div className="badge">A</div>
        </div>
        <div>
          <span className="tag">About me</span>
          <h2>
            I’m not just <span>another designer</span>
          </h2>
          <p>
            Hi, I’m Amna Mehmood. I turn ideas into clean, easy-to-use designs
            and build them on the front end.
          </p>
          <Link className="btn dark" href="/contact">
            Let’s talk
          </Link>
        </div>
      </section>

      <Services />

      <section className="projects">
        <div className="head">
          <h2>Recent projects</h2>
          <Link href="/projects">View all →</Link>
        </div>
        <div className="pgrid">
          {projects.map((project) => (
            <article key={project.slug}>
              <div
                className="shot"
                style={
                  project.image
                    ? { backgroundImage: `url(${project.image})` }
                    : undefined
                }
              >
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="go">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Open ${project.title}`}
                  >
                    →
                  </Link>
                </div>
              </div>
              <h3>{project.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <ContactForm />
    </main>
  );
}

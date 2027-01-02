/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Services from "@/components/Services";
import { projects } from "@/data/projects";

const tools = [
  { name: "Figma", icon: "figma" },
  { name: "HTML5", icon: "html5" },
  { name: "CSS3", icon: "css3" },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Supabase", icon: "supabase" },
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

        <Link className="card" href="/contact">
          <span>
            <strong>Available for projects</strong>
            <small>Share a few details, and I’ll get back to you.</small>
          </span>
          <span className="arrow">↗</span>
        </Link>
      </section>
      <div className="marquee">
        <div className="track">
          {[0, 1].map((copy) => (
            <div key={copy} className="set" aria-hidden={copy === 1}>
              {tools.map((tool) => (
                <span key={tool.name}>
                  <img
                    src={`https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/${tool.icon}/${tool.icon}-original.svg`}
                    alt=""
                  />
                  {tool.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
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
      <Services />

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

      <ContactForm />
    </main>
  );
}

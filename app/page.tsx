import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const services = [
  {
    title: "Web development",
    text: "HTML, CSS, JavaScript builds.",
    icon: "m8 7-5 5 5 5m8-10 5 5-5 5M14 5l-4 14",
  },
  {
    title: "Web design",
    text: "Responsive site layouts.",
    icon: "M3 5h18v14H3zM3 9h18",
  },
  {
    title: "UI/UX design",
    text: "Flows, wireframes and prototypes.",
    icon: "m4 20 4-1L19 8l-3-3L5 16z",
  },
  {
    title: "Brand design",
    text: "Logos and identity systems.",
    icon: "m12 3 3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6L3 10l6-1z",
  },
  {
    title: "Mobile app",
    text: "App screens and interactions.",
    icon: "M7 3h10v18H7zM11 18h2",
  },
];

export default function Home() {
  return (
    <main>
      <section className="grid items-center gap-8 px-8 py-10 md:grid-cols-2 md:px-20">
        <div>
          <p>Amna Mehmood</p>
          <h1 className="mt-3 text-5xl font-semibold">Web developer</h1>
          <p className="mt-3 text-ink/60">
            I build clean, friendly websites and apps that are easy to use.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/projects"
              className="rounded-lg bg-ink px-4 py-2 text-sm text-white"
            >
              View projects
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border px-4 py-2 text-sm"
            >
              Get in touch
            </Link>
          </div>
        </div>
        <Image
          src="/amna.png"
          alt="Amna Mehmood"
          width={500}
          height={500}
          preload
          className="aspect-square w-full max-w-md justify-self-end rounded-3xl object-cover"
        />
      </section>

      <section className="px-8 py-16 md:px-20">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-semibold">Recent projects</h2>
          <Link href="/projects" className="text-sm text-accent underline">
            View all
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </section>

      <section className="bg-white px-8 py-16 md:px-20">
        <h2 className="text-3xl font-semibold">Services</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => (
            <div key={service.title} className="rounded-2xl bg-paper p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft text-accent">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d={service.icon} />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-ink/60">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid items-center gap-8 px-8 py-16 md:grid-cols-2 md:px-20">
        <Image
          src="/amna.png"
          alt="Amna Mehmood"
          width={600}
          height={450}
          className="aspect-[4/3] w-full rounded-3xl object-cover"
        />
        <div>
          <h2 className="text-3xl font-semibold">About me</h2>
          <p className="mt-3 text-ink/60">
            Main web development seekh rahi hoon aur saaf, aasan websites banati
            hoon.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/contact"
              className="rounded-lg bg-ink px-4 py-2 text-sm text-white"
            >
              Let’s talk
            </Link>
            <a
              href="/cv.pdf"
              download
              className="rounded-lg border px-4 py-2 text-sm"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>

      <section className="px-8 pb-16 md:px-20">
        <h2 className="mb-6 text-3xl font-semibold">Let’s work together</h2>
        <ContactForm />
      </section>
    </main>
  );
}

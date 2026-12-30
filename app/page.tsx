import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const services = [
  { title: "Web development", text: "HTML, CSS, JavaScript builds." },
  { title: "Web design", text: "Responsive site layouts." },
  { title: "UI/UX design", text: "Flows, wireframes and prototypes." },
  { title: "Brand design", text: "Logos and identity systems." },
  { title: "Mobile app", text: "App screens and interactions." },
];

export default function Home() {
  return (
    <main>
      <section className="grid items-center gap-8 px-8 py-10 md:grid-cols-2">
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
            <Link href="/contact" className="rounded-lg border px-4 py-2 text-sm">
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

      <section className="bg-white px-8 py-16 md:px-20">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-semibold">Recent projects</h2>
          <Link href="/projects" className="text-sm text-accent underline">
            View all
          </Link>
        </div>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {projects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </section>

      <section className="bg-white px-8 py-10">
        <h2 className="text-3xl font-semibold">Services</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => (
            <div key={service.title} className="rounded-2xl bg-paper p-5">
              <div className="h-10 w-10 rounded-xl bg-soft"></div>
              <h3 className="mt-4 font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-ink/60">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid items-center gap-8 px-8 py-10 md:grid-cols-2">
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
            Main web development seekh rahi hoon aur saaf, aasan websites banati hoon.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/contact" className="rounded-lg bg-ink px-4 py-2 text-sm text-white">
              Let’s talk
            </Link>
            <a href="/cv.pdf" download className="rounded-lg border px-4 py-2 text-sm">
              Download CV
            </a>
          </div>
        </div>
      </section>

      <section className="mx-8 my-10 rounded-3xl bg-soft px-6 py-14 text-center">
        <h2 className="text-3xl font-semibold">Tell me about your next project</h2>
        <p className="mt-3 text-ink/60">
          Have an idea for a website or app? Let’s talk about it.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-lg bg-ink px-5 py-3 text-sm text-white"
        >
          Get in touch
        </Link>
      </section>
    </main>
  );
}
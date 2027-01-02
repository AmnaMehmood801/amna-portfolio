import Image from "next/image";
import Link from "next/link";

const skills = [
  "Figma",
  "UI/UX design",
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
];

export default function About() {
  return (
    <main>
      <section className="grid items-center gap-10 px-8 py-10 md:grid-cols-[2fr_3fr] md:px-20">
        <Image
          src="/amna.png"
          alt="Amna Mehmood"
          width={500}
          height={530}
          preload
          className="aspect-[19/20] w-full rounded-3xl object-cover"
        />
        <div>
          <h1 className="text-5xl font-semibold">About me</h1>
          <p className="mt-4 text-ink/60">
            I’m Amna Mehmood, a BSCS student in my 3rd semester. I design
            interfaces and build them on the front end.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/contact"
              className="rounded-lg bg-ink px-4 py-2 text-sm text-white"
            >
              Hire me
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-soft px-8 py-10 md:px-20">
        <h2 className="text-3xl font-semibold">My story</h2>
        <p className="mt-3 text-ink/60">
          I’m following a product engineer roadmap. So far I have worked on
          UI/UX design and front-end development, and I built a full-stack
          project, LocalServe, during a bootcamp.
        </p>
      </section>

      <section className="px-8 py-10 md:px-20">
        <h2 className="text-3xl font-semibold">Skills and tools</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full bg-ink/5 px-4 py-2 text-xs font-semibold"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className="px-8 py-10 md:px-20">
        <h2 className="text-3xl font-semibold">Education</h2>
        <div className="mt-5 rounded-2xl border border-ink/10 bg-white p-4">
          <h3 className="font-semibold">BS Computer Science</h3>
          <p className="text-sm text-ink/60">3rd semester, in progress</p>
        </div>
      </section>

      <section className="mx-8 my-10 rounded-3xl bg-soft px-6 py-12 text-center md:mx-20">
        <h2 className="text-3xl font-semibold">Let’s work together</h2>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-lg bg-ink px-5 py-3 text-sm text-white"
        >
          Contact me
        </Link>
      </section>
    </main>
  );
}

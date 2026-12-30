import Image from "next/image";
import Link from "next/link";

const skills = ["Figma", "HTML", "CSS", "JavaScript", "WordPress", "[Skill]"];

const job = { title: "[Job title]", place: "[Organisation], [Year]" };
const course = { title: "[Degree or course]", place: "[Organisation], [Year]" };

const timeline = [
  { heading: "Experience", items: [job, job] },
  { heading: "Education", items: [course, course] },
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
            [A short introduction in your own words.]
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/contact"
              className="rounded-lg bg-ink px-4 py-2 text-sm text-white"
            >
              Hire me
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

      <section className="bg-soft px-8 py-10 md:px-20">
        <h2 className="text-3xl font-semibold">My story</h2>
        <p className="mt-3 text-ink/60">
          [How you started, what you care about in web development, and where
          you are heading.]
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

      <div className="grid gap-6 px-8 py-10 md:grid-cols-2 md:px-20">
        {timeline.map((group) => (
          <section key={group.heading}>
            <h2 className="text-3xl font-semibold">{group.heading}</h2>
            <div className="mt-5 space-y-2">
              {group.items.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-ink/10 bg-white p-4"
                >
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-ink/60">{item.place}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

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

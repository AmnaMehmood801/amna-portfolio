import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main>
      <section className="bg-white px-6 py-12 md:px-16">
        <Link
          href="/projects"
          className="text-sm font-semibold text-accent underline"
        >
          ← Back to projects
        </Link>
        <p className="mt-8 text-sm text-accent">Project</p>
        <h1 className="mt-4 text-6xl font-semibold md:text-8xl">
          {project.title}
        </h1>
        <p className="mt-6 text-ink/60">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full bg-ink/5 px-4 py-2 text-xs font-semibold"
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              className="rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-white"
            >
              View Live Demo
            </a>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              className="rounded-lg border border-ink/10 bg-paper px-6 py-3 text-sm font-semibold"
            >
              View Source Code
            </a>
          )}
        </div>

        <div className="relative mt-5 aspect-video overflow-hidden rounded-3xl bg-soft md:aspect-[2/1]">
          {project.image && (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="100vw"
              className="object-cover"
            />
          )}
        </div>
      </section>

      <div className="space-y-16 px-6 py-14 md:px-16">
        <section className="grid gap-8 md:grid-cols-2">
          {project.problem && (
            <div>
              <h2 className="text-3xl font-semibold">Problem</h2>
              <p className="mt-3 text-ink/60">{project.problem}</p>
            </div>
          )}
          <div>
            <h2 className="text-3xl font-semibold">My role</h2>
            <p className="mt-3 text-ink/60">{project.role}</p>
          </div>
        </section>

        {project.screenshots && (
          <section>
            <h2 className="text-3xl font-semibold">Screenshots</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {project.screenshots.map((shot) => (
                <figure key={shot.caption}>
                  <div className="relative aspect-[7/4] overflow-hidden rounded-2xl bg-soft">
                    {shot.image && (
                      <Image
                        src={shot.image}
                        alt={shot.caption}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <figcaption className="mt-2 text-sm text-ink/60">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {project.results && (
          <section>
            <h2 className="text-3xl font-semibold">Results</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {project.results.map((result) => (
                <div key={result.title} className="rounded-2xl bg-white p-5">
                  <h3 className="text-xl font-semibold">{result.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">{result.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">About this project</h2>
            <p className="mt-3 text-ink/60">{project.about}</p>
          </div>
          {project.features && (
            <div>
              <h3 className="text-xl font-semibold">Key features</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <nav className="flex justify-between gap-4 border-t border-ink/10 pt-6 text-sm font-semibold underline">
          <Link href={`/projects/${previous.slug}`}>← {previous.title}</Link>
          <Link href="/projects">All Projects</Link>
          <Link href={`/projects/${next.slug}`}>{next.title} →</Link>
        </nav>
      </div>
    </main>
  );
}

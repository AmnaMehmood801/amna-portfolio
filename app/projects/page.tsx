import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <main className="bg-white px-8 py-16 md:px-20">
      <h1 className="text-4xl font-semibold">Projects</h1>
      <p className="mt-3 text-ink/60">
        Some of the things I have been building.
      </p>
      <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
        {projects.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </main>
  );
}

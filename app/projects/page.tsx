"use client";

import Link from "next/link";
import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

// Button label -> tag used in data/projects.ts
const filters = [
  { label: "All", tag: "" },
  { label: "Web", tag: "Website" },
  { label: "Full-stack", tag: "Full-stack" },
];

export default function Projects() {
  const [active, setActive] = useState("");
  const visible = projects.filter(
    (project) => !active || project.tags.includes(active),
  );

  return (
    <main className="px-8 py-16 md:px-20">
      <h1 className="text-5xl font-semibold">All projects</h1>
      <p className="mt-3 text-ink/60">Things I have built while learning.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.label}
            type="button"
            aria-pressed={active === filter.tag}
            onClick={() => setActive(filter.tag)}
            className={`rounded-full px-5 py-2 text-sm font-semibold ${
              active === filter.tag ? "bg-ink text-white" : "bg-ink/5"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
      {visible.length === 0 && (
        <p className="mt-8 text-ink/60">No projects here yet.</p>
      )}

      <section className="mt-16 rounded-3xl bg-soft px-6 py-12 text-center">
        <h2 className="text-3xl font-semibold">Have a project in mind?</h2>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-lg bg-ink px-5 py-3 text-sm text-white"
        >
          Let’s talk
        </Link>
      </section>
    </main>
  );
}

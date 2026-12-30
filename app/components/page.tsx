import Button from "@/components/Button";
import ProjectCard from "@/components/ProjectCard";

export default function Components() {
  return (
    <main className="flex flex-wrap items-start gap-4 p-8">
      <Button>View projects</Button>
      <Button variant="light">Get in touch</Button>
      <Button variant="accent">Accent button</Button>
      <ProjectCard title="Project name" tag="Website" />
    </main>
  );
}

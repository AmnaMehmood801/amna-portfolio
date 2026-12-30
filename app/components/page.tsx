import Button from "@/components/Button";
import ProjectCard from "@/components/ProjectCard";
import Tag from "@/components/Tag";

export default function Components() {
  return (
    <main className="flex flex-wrap items-start gap-4 p-8">
      <Button>View projects</Button>
      <Button variant="light">Get in touch</Button>
      <Button variant="accent">Accent button</Button>
      <div className="w-96">
        <ProjectCard
          slug="vesper"
          title="VESPER"
          tags={["App", "Website"]}
          description="Apna role, tools"
        />
      </div>
      <Tag>App</Tag>
    </main>
  );
}
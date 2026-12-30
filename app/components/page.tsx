import Button from "@/components/Button";

export default function Components() {
  return (
    <main className="flex gap-4 p-8">
      <Button>View projects</Button>
      <Button variant="light">Get in touch</Button>
      <Button variant="accent">Accent button</Button>
    </main>
  );
}

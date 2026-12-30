import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <main className="px-8 py-16 md:px-20">
      <h1 className="text-5xl font-semibold">Let’s work together</h1>
      <p className="mt-3 mb-8 text-ink/60">
        Tell me what you need and how to reach you.
      </p>
      <ContactForm full />
    </main>
  );
}

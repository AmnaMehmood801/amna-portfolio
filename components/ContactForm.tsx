const field =
  "mt-2 w-full rounded-xl border border-ink/30 bg-white px-4 py-3 font-normal";
const services = [
  "Brand design",
  "UI/UX design",
  "Web design",
  "Web development",
  "Mobile app",
];
const contacts = ["Email", "WhatsApp", "LinkedIn", "GitHub"];

// full = the extra fields used on the Contact page
export default function ContactForm({ full = false }: { full?: boolean }) {
  return (
    <div className="grid gap-8 rounded-3xl bg-white p-4 md:grid-cols-[2fr_1fr]">
      <form className="grid gap-4 p-4 text-sm font-semibold sm:grid-cols-2">
        <label>
          Name
          <input name="name" placeholder="Your name" className={field} />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            className={field}
          />
        </label>
        <label className={full ? "" : "sm:col-span-2"}>
          Service
          <select name="service" defaultValue="" className={field}>
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </label>
        {full && (
          <label>
            Budget (optional)
            <input name="budget" className={field} />
          </label>
        )}
        <label className="sm:col-span-2">
          Message
          <textarea
            name="message"
            rows={4}
            placeholder="Tell me about your project"
            className={field}
          />
        </label>
        {/* type="button": sending is not connected yet */}
        <button
          type="button"
          className="justify-self-start rounded-lg bg-accent px-5 py-3"
        >
          Send message
        </button>
      </form>

      <div className="rounded-2xl bg-soft p-6">
        <h3 className="text-xl font-semibold">Contact details</h3>
        <p className="mt-2 text-sm">Choose whichever is easiest for you.</p>
        <ul className="mt-5 space-y-4 text-sm font-semibold">
          {contacts.map((contact) => (
            <li key={contact} className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-full bg-white" />
              {contact}
            </li>
          ))}
        </ul>
        {full && <p className="mt-6 text-sm">Reply time: [add yours here]</p>}
      </div>
    </div>
  );
}

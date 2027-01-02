"use client";

import { site } from "@/data/site";

const services = [
  "Brand design",
  "UI/UX design",
  "Web design",
  "Web development",
  "Mobile app design",
];
// Opens the visitor's email app with the form already filled in
function sendEmail(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = [...data].map(([key, value]) => `${key}: ${value}`).join("\n");
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
}

// full = also show the budget field (Contact page)
export default function ContactForm({ full = false }: { full?: boolean }) {
  return (
    <section className="contact">
      <div>
        <h2>Let’s work together</h2>
        <p>Tell me about your project and I’ll get back to you.</p>
        <form onSubmit={sendEmail}>
          <label>
            Name
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            Email
            <input type="email" name="email" required autoComplete="email" />
          </label>
          <label className={full ? "" : "full"}>
            Service
            <select name="service">
              {services.map((service) => (
                <option key={service}>{service}</option>
              ))}
            </select>
          </label>
          {full && (
            <label>
              Budget (optional)
              <input name="budget" />
            </label>
          )}
          <label className="full">
            Message
            <textarea name="message" rows={4} required />
          </label>
          <button className="btn dark" type="submit">
            Send message
          </button>
          <span className="note full">
            This opens your email app with the message ready to send.
          </span>
        </form>
      </div>
      <div className="art" aria-hidden="true">
        <div className="plane">
          <div className="tile">
            <svg viewBox="0 0 24 24">
              <path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
            </svg>
          </div>
          <div className="tile">
            <svg viewBox="0 0 24 24">
              <path d="M4 5h16v12H9l-5 4z" />
            </svg>
          </div>
          <div className="tile">
            <svg viewBox="0 0 24 24">
              <path d="M8 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0" />
            </svg>
          </div>
          <div className="tile">
            <svg viewBox="0 0 24 24">
              <path d="M3 5h18v16H3zM3 10h18M8 3v4M16 3v4" />
            </svg>
          </div>
          <div className="tile main">
            <svg viewBox="0 0 24 24">
              <path d="M3 5h18v14H3zM3 7l9 7 9-7" />
            </svg>
          </div>
          <div className="tile">
            <svg viewBox="0 0 24 24">
              <path d="M21 3 3 11l7 3 3 7zM10 14l5-5" />
            </svg>
          </div>
          <div className="tile">
            <svg viewBox="0 0 24 24">
              <path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12M10 9a2 2 0 1 0 4 0 2 2 0 1 0-4 0" />
            </svg>
          </div>
          <div className="tile">
            <svg viewBox="0 0 24 24">
              <path d="M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18" />
            </svg>
          </div>
          <div className="tile">
            <svg viewBox="0 0 24 24">
              <path d="M4 20l4-1L20 7l-3-3L5 16z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

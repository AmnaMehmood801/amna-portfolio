"use client";

import { useState } from "react";

const services = [
  {
    name: "Brand design",
    text: "Logo, colors and type that make a business easy to recognise.",
  },
  {
    name: "UI/UX design",
    text: "Clear screens and user flows, shown as clickable prototypes.",
  },
  {
    name: "Web design",
    text: "Responsive layouts that look good on phones and desktops.",
  },
  {
    name: "Web development",
    text: "Clean websites built from the approved design.",
  },
  {
    name: "Mobile app design",
    text: "Simple app screens for Android and iOS.",
  },
];

export default function Services() {
  const [open, setOpen] = useState(0); // which panel is wide

  return (
    <section className="services">
      <h2>What I offer</h2>
      <div className="acc">
        {services.map((service, i) => (
          <button
            key={service.name}
            type="button"
            style={
              i === open
                ? {
                    backgroundImage: `linear-gradient(to top, #222 15%, #22222255), url(/services/${i + 1}.png)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : undefined
            }
            className={i === open ? "svc on" : "svc"}
            aria-expanded={i === open}
            onClick={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onMouseEnter={() => setOpen(i)}
          >
            <span className="name">{service.name}</span>
            <span className="body">
              <b>{service.name}</b>
              <span>{service.text}</span>
            </span>
            <span className="num">0{i + 1}</span>
          </button>
        ))}
      </div>
    </section>
  );
}


type Project = {
  slug: string;
  title: string;
  tags: string[];
  description: string;
  image?: string; // e.g. "/projects/streamly.jpg" (file goes in public/projects/)
  summary: string;
  tools: string[];
  liveUrl?: string;
  codeUrl?: string;
  problem?: string;
  role: string;
  screenshots?: { caption: string; image?: string }[];
  results?: { title: string; text: string }[];
  about: string;
  features?: string[];
};

export const projects: Project[] = [
  {
    slug: "streamly",
    title: "Streamly",
    tags: ["Website"],
    description: "Netflix-style landing page",
    summary: "A Netflix-inspired landing page built with HTML and CSS.",
    tools: ["HTML", "CSS"],
    role: "I built the landing page front end.",
    about:
      "This is a front-end practice project. Streaming does not work; it is a landing page only.",
  },
  {
    slug: "localserve",
    title: "LocalServe",
    tags: ["Full-stack"],
    description: "Full-stack bootcamp project",
    summary: "A full-stack project I built during a bootcamp.",
    tools: [],
    role: "I built this project as part of my bootcamp.",
    about: "My full-stack project from the bootcamp.",
  },
  {
    slug: "portfolio",
    title: "My Portfolio",
    tags: ["Website"],
    description: "Personal portfolio website",
    summary: "My personal portfolio, built with Next.js and Tailwind CSS.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    codeUrl: "https://github.com/AmnaMehmood801/amna-portfolio",
    role: "I designed it and built it with help from AI.",
    about: "A website that introduces me and shows my projects.",
  },
];

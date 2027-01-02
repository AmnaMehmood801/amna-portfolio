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
];

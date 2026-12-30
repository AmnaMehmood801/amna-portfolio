type Project = {
  slug: string;
  title: string;
  tags: string[];
  description: string;
  image?: string; // e.g. "/projects/vesper.jpg" (file goes in public/projects/)
  summary: string;
  tools: string[];
  liveUrl?: string; // delete the line to hide the button
  codeUrl?: string;
  problem: string;
  role: string;
  screenshots: { caption: string; image?: string }[];
  results: { title: string; text: string }[];
  about: string;
  features: string[];
};

// Temporary text shared by all projects. Replace it project by project.
const placeholder = {
  summary: "[One-line summary of the project.]",
  tools: ["HTML5", "CSS3", "JavaScript"],
  liveUrl: "#",
  codeUrl: "#",
  problem: "[What needed solving, and for whom.]",
  role: "[What you were responsible for.]",
  screenshots: [
    { caption: "Desktop view: [screen name]" },
    { caption: "Projects view: [screen name]" },
    { caption: "Mobile view: [screen name]" },
  ],
  results: [1, 2, 3].map((n) => ({
    title: `[Result ${n}]`,
    text: "[What changed for the user or client.]",
  })),
  about: "[How you approached it and what you learned.]",
  features: [
    "Bold hero section",
    "Scroll and hover animations",
    "Mobile-first design",
    "[Another feature]",
  ],
};

const card = { tags: ["App", "Website"], description: "Apna role, tools" };

export const projects: Project[] = [
  { slug: "vesper", title: "VESPER", ...card, ...placeholder },
  { slug: "nexora", title: "NEXORA", ...card, ...placeholder },
  { slug: "streamly", title: "Streamly", ...card, ...placeholder },
];

type Project = {
  slug: string;
  title: string;
  tags: string[];
  description: string;
  image?: string; // e.g. "/projects/vesper.jpg" (file goes in public/projects/)
};

export const projects: Project[] = [
  {
    slug: "vesper",
    title: "VESPER",
    tags: ["App", "Website"],
    description: "Apna role, tools",
  },
  {
    slug: "nexora",
    title: "NEXORA",
    tags: ["App", "Website"],
    description: "Apna role, tools",
  },
  {
    slug: "streamly",
    title: "Streamly",
    tags: ["App", "Website"],
    description: "Apna role, tools",
  },
];

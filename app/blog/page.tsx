"use client";

import { useState } from "react";

const categories = ["All", "Design", "Code", "Career"];

// Placeholder posts: replace with real ones
const posts = ["Design", "Code", "Career"].map((category) => ({
  category,
  details: `${category}, [date], [read time]`,
  title: "[Post title]",
  summary: "[Short summary of the post.]",
}));

export default function Blog() {
  const [active, setActive] = useState("All");
  const visible = posts.filter(
    (post) => active === "All" || post.category === active,
  );

  return (
    <main className="px-8 py-16 md:px-20">
      <h1 className="text-5xl font-semibold">Blog</h1>
      <p className="mt-3 text-ink/60">Notes on design, code and career.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={`rounded-full px-5 py-2 text-sm font-semibold ${
              active === category ? "bg-ink text-white" : "bg-ink/5"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-6">
        {visible.map((post) => (
          <article
            key={post.category}
            className="grid items-center gap-6 md:grid-cols-[1fr_2fr]"
          >
            <div className="aspect-[3/2] rounded-2xl bg-soft"></div>
            <div>
              <p className="text-sm text-ink/60">{post.details}</p>
              <h2 className="mt-2 text-2xl font-semibold">{post.title}</h2>
              <p className="mt-2 text-sm text-ink/60">{post.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

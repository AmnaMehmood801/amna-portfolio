import Link from "next/link";

export default function ProjectCard({
  title,
  tag,
  slug,
  description,
}: {
  title: string;
  tag: string;
  slug?: string;
  description?: string;
}) {
  return (
    <Link
      href={slug ? `/projects/${slug}` : "/projects"}
      className="block w-full rounded-2xl bg-white p-4"
    >
      <div className="h-48 rounded-xl bg-soft"></div>
      <span className="mt-3 inline-block rounded-full bg-ink/5 px-3 py-1 text-xs">
        {tag}
      </span>
      <h3 className="mt-2 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-ink/60">{description}</p>
    </Link>
  );
}

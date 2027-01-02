import Image from "next/image";
import Link from "next/link";

// Curves around the two cutouts (same white as the section behind the cards)
const topCurve =
  "absolute h-6 w-6 bg-[radial-gradient(circle_at_bottom_left,transparent_1.5rem,white_1.5rem)]";
const bottomCurve =
  "absolute h-6 w-6 bg-[radial-gradient(circle_at_top_left,transparent_1.5rem,white_1.5rem)]";

export default function ProjectCard({
  title,
  tags,
  slug,
  description,
  image,
}: {
  title: string;
  tags: string[];
  slug: string;
  description: string;
  image?: string;
}) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group block w-full rounded-3xl bg-white p-3 motion-safe:transition-transform motion-safe:hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3]">
        <div className="absolute inset-0 overflow-hidden rounded-3xl bg-soft">
          {image && (
            <Image
              src={image}
              alt={title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="absolute right-0 top-0 flex gap-2 rounded-bl-3xl bg-white pb-2.5 pl-2.5">
          <span className={`${topCurve} right-full top-0`} />
          <span className={`${topCurve} right-0 top-full`} />
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-ink/5 px-4 py-2.5 text-sm font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="absolute bottom-0 right-0 rounded-tl-3xl bg-white pl-2.5 pt-2.5">
          <span className={`${bottomCurve} bottom-0 right-full`} />
          <span className={`${bottomCurve} bottom-full right-0`} />
          <span
            aria-hidden="true"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-2xl text-white group-hover:bg-accent"
          >
            →
          </span>
        </div>
      </div>
      <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
      <p className="text-ink/60">{description}</p>
    </Link>
  );
}

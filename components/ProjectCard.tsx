export default function ProjectCard({
  title,
  tag,
}: {
  title: string;
  tag: string;
}) {
  return (
    <div className="w-72 rounded-2xl bg-white p-4">
      <div className="h-40 rounded-xl bg-soft"></div>
      <span className="mt-3 inline-block rounded-full bg-paper px-3 py-1 text-xs">
        {tag}
      </span>
      <h3 className="mt-2 text-lg font-semibold">{title}</h3>
    </div>
  );
}

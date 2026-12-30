export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-ink/5 px-3 py-1 text-xs">
      {children}
    </span>
  );
}

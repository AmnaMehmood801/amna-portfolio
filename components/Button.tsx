const styles = {
  dark: "bg-ink text-white",
  light: "bg-paper text-ink border",
  accent: "bg-accent text-white"
};

export default function Button({
  children,
  variant = "dark" ,
}: {
  children: React.ReactNode;
 variant?: "dark" | "light" | "accent";
}) {
  return (
    <button className={`rounded-lg px-4 py-2 text-sm ${styles[variant]}`}>
      {children}
    </button>
  );
}
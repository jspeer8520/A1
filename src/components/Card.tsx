export default function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-8 shadow-lg">
      <h2 className="text-xl font-bold mb-6 text-[var(--accent)]">{title}</h2>
      {children}
    </div>
  );
}

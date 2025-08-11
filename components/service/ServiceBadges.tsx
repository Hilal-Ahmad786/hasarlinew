export default function ServiceBadges({ items }: { items: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      {items.map((t) => (
        <span key={t} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-white/90 backdrop-blur">
          {t}
        </span>
      ))}
    </div>
  );
}

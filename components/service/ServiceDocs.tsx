export default function ServiceDocs({
  title = "Gerekli Belgeler",
  items,
  note,
}: {
  title?: string;
  items: string[];
  note?: string;
}) {
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">{title}</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">✅ {i}</div>
          ))}
        </div>
        {note && <p className="mt-6 text-center text-slate-600">{note}</p>}
      </div>
    </section>
  );
}

export default function ServicePricing({
  title = "Fiyatı Belirleyen Faktörler",
  items,
}: {
  title?: string;
  items: string[];
}) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">{title}</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">• {i}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

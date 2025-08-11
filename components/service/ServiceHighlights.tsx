type Item = { title: string; desc: string; icon?: string };
export default function ServiceHighlights({ items }: { items: Item[] }) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Neden Biz?</h2>
        <p className="mt-2 text-slate-600 text-center">Şeffaf süreç, hızlı teklif, güvenli devir.</p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-cyan-200"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-2xl">{it.icon ?? "⭐"}</div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{it.title}</h3>
              <p className="mt-1 text-slate-600">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

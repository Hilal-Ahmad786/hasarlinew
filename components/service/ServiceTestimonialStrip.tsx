export default function ServiceTestimonialStrip({
  items,
}: {
  items: { name: string; text: string; city?: string }[];
}) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-cyan-100 grid place-items-center font-bold text-cyan-700">
                  {t.name.split(" ").map(s=>s[0]).join("").slice(0,2)}
                </div>
                <figcaption>
                  <div className="font-semibold text-slate-900">{t.name}</div>
                  {t.city && <div className="text-sm text-slate-500">{t.city}</div>}
                </figcaption>
              </div>
              <blockquote className="mt-3 text-slate-700">“{t.text}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

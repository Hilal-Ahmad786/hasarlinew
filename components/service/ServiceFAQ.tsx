type QA = { q: string; a: string };
export default function ServiceFAQ({ items }: { items: QA[] }) {
  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">Sık Sorulan Sorular</h2>
        <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50">
          {items.map((qa) => (
            <details key={qa.q} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold text-slate-900 flex items-center justify-between">
                {qa.q}
                <span className="ml-3 text-slate-400 group-open:rotate-180 transition">▾</span>
              </summary>
              <p className="mt-3 text-slate-700">{qa.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

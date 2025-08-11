export default function CityFAQ({ faqs }: { faqs: [string, string][] }) {
  return (
    <section className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Sıkça Sorulan Sorular</h2>
        <div className="mt-8 space-y-4">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm open:shadow-md transition">
              <summary className="marker:hidden flex cursor-pointer list-none items-center justify-between">
                <span className="text-lg font-semibold text-slate-900">{q}</span>
                <span className="ml-4 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700 text-sm group-open:hidden">+</span>
                <span className="ml-4 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700 text-sm hidden group-open:inline">−</span>
              </summary>
              <p className="mt-3 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

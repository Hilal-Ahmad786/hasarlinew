import Link from "next/link";

export default function CoverageCities() {
  const cities = [
    ["İstanbul", "/istanbul", "İlçelerin tamamında yerinde ekspertiz + çekici."],
    ["Bursa", "/bursa", "Osmangazi, Nilüfer, Yıldırım ve tüm ilçeler."],
    ["Kocaeli", "/kocaeli", "İzmit, Gebze ve çevresi, aynı gün devir."],
  ];
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Hizmet Verdiğimiz Bölgeler</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cities.map(([name, href, desc]) => (
            <Link
              key={href}
              href={href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg hover:border-cyan-200"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1 text-cyan-700 text-sm">
                📍 {name}
              </div>
              <p className="mt-3 text-slate-600">{desc}</p>
              <div className="mt-4 inline-flex items-center text-cyan-700 font-semibold">
                Detay <span className="ml-1 transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

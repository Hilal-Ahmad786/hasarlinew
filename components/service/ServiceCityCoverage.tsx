import Link from "next/link";
export default function ServiceCityCoverage({
  title,
  cities,
}: {
  title: string;
  cities: { name: string; url: string; bullets: string[] }[];
}) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">{title}</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cities.map((c) => (
            <div key={c.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-slate-900">
                <Link href={c.url} className="hover:text-cyan-600">{c.name}</Link> Bölgesi
              </h3>
              <ul className="mt-3 space-y-1 text-slate-600">
                {c.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
              <div className="mt-4 text-sm text-slate-500">Anahtar kelimeler: {c.name} araç alan, {c.name.toLowerCase()} hasarlı/kazalı araç alımı</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

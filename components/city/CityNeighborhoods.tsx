export default function CityNeighborhoods({
  city,
  groups,
}: {
  city: string;
  groups: { title: string; items: string[] }[];
}) {
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">{city} İlçeleri & Bölgeleri</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.map((g) => (
            <div key={g.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{g.title}</h3>
              <ul className="mt-3 columns-2 gap-4 text-slate-600">
                {g.items.map((i) => <li key={i} className="py-1">• {i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

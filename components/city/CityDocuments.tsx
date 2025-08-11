export default function CityDocuments() {
  const docs = ["Ruhsat", "Kimlik / Ehliyet", "Noter Satış Belgesi", "Vekalet (gerekirse)"];
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold">Gereken Belgeler</h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {docs.map((d) => (
            <div key={d} className="rounded-xl border bg-white p-4 text-center shadow-sm">{d}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

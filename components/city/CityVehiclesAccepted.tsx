export default function CityVehiclesAccepted() {
  const cols = [
    ["Hasarlı / Kazalı", "Ağır hasarlı kayıt", "Boyasız değişenli", "Airbag patlak"],
    ["Pert Kayıtlı", "Tramer yüksek", "Şasi onarım", "İskelet hasar"],
    ["Motor Arızalı", "Blok çatlak", "Conta yanık", "Piston/segman"],
  ];
  return (
    <section className="py-14 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold">Alım Yapılan Araç Türleri</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {cols.map((list, idx) => (
            <div key={idx} className="rounded-2xl bg-white border p-6 shadow-sm">
              <ul className="space-y-2">
                {list.map((li) => (
                  <li key={li} className="text-slate-700">• {li}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

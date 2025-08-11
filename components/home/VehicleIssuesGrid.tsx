export default function VehicleIssuesGrid() {
  const issues = [
    ["Motor Blok", "Blok çatlağı, yatak sarma, piston/segman arızaları."],
    ["Silindir Kapağı", "Conta yanığı, çatlak, supap/valf hasarı."],
    ["Elektrik/ECU", "Beyin arızası, sensör/enjektör problemleri."],
    ["Şanzıman", "Otomatik/manuel vites kutusu arızaları."],
    ["Kaporta/Şasi", "Ağır hasar, şasi düzeltme gerektiren durumlar."],
    ["Pert/Sigorta", "Pert kayıtlı, ağır hasarlı, sigorta çıkması."],
  ];
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Aldığımız Hasar Türleri</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {issues.map(([t, d]) => (
            <div
              key={t}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-cyan-200"
            >
              <h3 className="text-lg font-semibold text-slate-900">{t}</h3>
              <p className="mt-2 text-slate-600">{d}</p>
              <div className="mt-4 flex gap-2">
                {["Ekspertiz", "Teklif", "Devir"].map((tag) => (
                  <span key={tag} className="text-xs rounded-full bg-slate-100 px-2 py-1 text-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

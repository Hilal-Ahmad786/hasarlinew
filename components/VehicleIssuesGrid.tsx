// components/home/VehicleIssuesGrid.tsx
export default function VehicleIssuesGrid() {
    const issues = [
      ["Motor Blok", "Blok çatlağı, yatak sarma, piston-segman arızaları."],
      ["Silindir Kapağı", "Conta yanığı, çatlak, supap ve valf hasarı."],
      ["Elektrik/ECU", "Beyin arızası, sensör/enjektör problemleri."],
      ["Şanzıman", "Otomatik/manuel vites kutusu arızaları."],
      ["Kaporta/Şasi", "Ağır hasar, şasi düzeltme gerektiren durumlar."],
      ["Pert/Sigorta", "Pert kayıtlı, ağır hasarlı, sigorta çıkması araçlar."],
    ];
    return (
      <section className="py-16 bg-slate-100">
        <div className="container">
          <h2 className="mb-8 text-center text-3xl font-bold">Aldığımız Hasar Türleri</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {issues.map(([title, desc]) => (
              <div key={title} className="card">
                <h3 className="text-lg font-semibold text-brand-700">{title}</h3>
                <p className="mt-2 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
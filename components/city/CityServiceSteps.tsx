export default function CityServiceSteps() {
  const steps = [
    ["Konum & Bilgi", "WhatsApp’tan konum ve kısa araç bilgisi alınır."],
    ["Yerinde Ekspertiz", "Motor/şasi ve genel durum kontrol edilir."],
    ["Teklif & Mutabakat", "Net rakam sunulur, anlaşırsak hemen işlem."],
    ["Noter & Ödeme", "Aynı gün devir ve EFT/havale ya da nakit."],
  ];
  return (
    <section className="py-14 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold">Nasıl Çalışıyoruz?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <div key={t} className="rounded-2xl bg-white border p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-500">Adım {i + 1}</div>
              <h3 className="mt-1 font-bold">{t}</h3>
              <p className="mt-2 text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

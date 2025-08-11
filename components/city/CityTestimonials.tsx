export default function CityTestimonials() {
  const items = [
    ["Hızlı ve güvenilir", "30 dakikada teklif aldım, aynı gün noter işlemi bitti."],
    ["Şeffaf ekspertiz", "Motor arızasını detaylı anlattılar, fiyat adildi."],
    ["Ücretsiz çekici", "Yürümeyen araç için çekici ayarladılar, ekstra ücret yok."],
  ];
  return (
    <section className="py-14 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center">Müşteri Yorumları</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white border p-6 shadow-sm">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServiceTestimonials() {
  const items = [
    { name: "E. Kılıç", text: "Yerinde inceleme sonrası aynı gün devir yaptık. Ödeme anında geldi.", city: "İstanbul" },
    { name: "S. Aydın", text: "Kazalı araç için adil teklif aldım. Çekici ve evraklarda hiç uğraşmadım.", city: "Bursa" },
  ];
  return (
    <section className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">Müşteri Yorumları</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((t)=>(
            <div key={t.name} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <p className="text-slate-700">“{t.text}”</p>
              <div className="mt-4 text-sm text-slate-500">{t.name} • {t.city}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

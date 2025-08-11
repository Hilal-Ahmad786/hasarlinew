export default function ProcessTimeline() {
  const steps = [
    ["Ücretsiz İnceleme", "Yerinizde/yerimizde detaylı kontrol."],
    ["Hızlı Teklif", "30 dk içinde adil fiyat."],
    ["Nakit Ödeme", "Anında nakit/EFT."],
    ["Aynı Gün Devir", "Noter ve çekici aynı gün."],
  ];
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Sürecimiz</h2>
        <div className="mt-10 relative grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* connector line for md+ */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          {steps.map(([title, desc], i) => (
            <div
              key={title}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="absolute -top-4 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 text-white font-bold shadow-lg">
                {i + 1}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-1 text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

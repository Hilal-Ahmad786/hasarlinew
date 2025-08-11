// components/home/ProcessTimeline.tsx
export default function ProcessTimeline() {
    const steps = [
      ["Ücretsiz İnceleme", "Yerinizde/yerimizde detaylı kontrol."],
      ["Hızlı Teklif", "30 dakika içinde adil fiyat teklifi."],
      ["Nakit Ödeme", "Anında nakit/eft."],
      ["Aynı Gün Devir", "Noter ve çekici süreçleri aynı gün."],
    ];
    return (
      <section className="section">
        <div className="container">
          <h2 className="mb-8 text-center text-3xl font-bold">Sürecimiz</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, desc], i) => (
              <div key={title} className="card text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-2xl font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                <p className="text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
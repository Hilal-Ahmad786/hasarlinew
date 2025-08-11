// components/home/Testimonials.tsx
export default function Testimonials() {
    const items = [
      ["Ayşe K.", "Kazalı aracımı aynı gün değerinde aldılar, süreç şeffaf ve çok hızlıydı."],
      ["Mert D.", "Motor arızalı aracım için adil teklif verdiler, ödemeyi anında yaptılar."],
      ["Selin T.", "Ücretsiz çekici ve noter işlemleriyle uğraştırmadılar, teşekkürler."],
    ];
    return (
      <section className="py-16 bg-slate-100">
        <div className="container">
          <h2 className="mb-8 text-center text-3xl font-bold">Müşteri Yorumları</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {items.map(([name, text]) => (
              <div key={name} className="card">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-brand-600 text-white flex items-center justify-center">★</div>
                  <div className="font-semibold">{name}</div>
                </div>
                <p className="mt-3 text-slate-600">“{text}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
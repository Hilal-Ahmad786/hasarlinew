export default function Testimonials() {
  const items = [
    ["Ayşe K.", "Kazalı aracımı aynı gün değerinde aldılar, süreç çok hızlıydı."],
    ["Mert D.", "Motor arızalı aracım için adil teklif, ödeme anında yapıldı."],
    ["Selin T.", "Ücretsiz çekici + noter işlemleriyle uğraştırmadılar."],
  ];
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Müşteri Yorumları</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map(([name, text]) => (
            <div
              key={name}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="absolute -top-4 left-6 h-10 w-10 rounded-full bg-cyan-500 text-white grid place-items-center text-lg shadow-lg">
                ★
              </div>
              <div className="pl-2">
                <div className="font-semibold text-slate-900">{name}</div>
                <p className="mt-2 text-slate-600">“{text}”</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

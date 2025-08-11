// components/home/FAQ.tsx
export default function FAQ() {
    const faqs = [
      ["Aracımı hangi durumda satmalıyım?", "Tamir masrafı araç değerinin %70’ini aşıyorsa veya ekonomik tamir mümkün değilse satmak mantıklıdır."],
      ["Fiyatı ne belirler?", "Marka-model, yıl, kilometre, hasarın boyutu, şanzıman/kaporta durumu ve pazar koşulları."],
      ["Hangi belgeler gerekli?", "Ruhsat, kimlik; noter satışı için ek evrakları süreçte yönlendiriyoruz."],
      ["Çekici ve ödeme süresi?", "Ücretsiz çekici ile aracı alır, anlaşma sonrası ödemeyi anında yaparız."],
    ];
    return (
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="mb-8 text-center text-3xl font-bold">Sıkça Sorulan Sorular</h2>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6">
            {faqs.map(([q, a]) => (
              <div key={q} className="card">
                <h3 className="mb-2 text-lg font-semibold">{q}</h3>
                <p className="text-slate-600">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
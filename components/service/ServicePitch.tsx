import { FaHandshake, FaMoneyBillWave, FaTruck, FaClipboardCheck } from "react-icons/fa";

export default function ServicePitch() {
  const items = [
    { icon: <FaClipboardCheck />, title: "Yerinde Ekspertiz", desc: "30 dk içinde kapsamlı değerlendirme, adil fiyat." },
    { icon: <FaMoneyBillWave />, title: "Anında Ödeme", desc: "Nakit veya EFT, noter sonrası beklemeden." },
    { icon: <FaTruck />, title: "Ücretsiz Çekici", desc: "Yürümeyen araçlarda dahi adresinizden teslim." },
    { icon: <FaHandshake />, title: "Güvenli Süreç", desc: "Noter, sözleşme ve faturalı, %100 şeffaf." },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">
          Neden Bizimle Satmalısınız?
        </h2>
        <p className="mt-3 text-slate-600 text-center max-w-3xl mx-auto">
          Marmara bölgesinde uzman ekip, hızlı teklif ve güvenli devir. Zaman kaybetmeyin, aracınızı değerinde satın.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="h-11 w-11 rounded-xl bg-slate-900/90 text-white flex items-center justify-center text-xl">
                {it.icon}
              </div>
              <h3 className="mt-4 font-semibold text-lg text-slate-900">{it.title}</h3>
              <p className="mt-2 text-slate-600">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

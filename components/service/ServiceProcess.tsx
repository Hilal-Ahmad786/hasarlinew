import { FaCamera, FaFileSignature, FaMoneyCheckAlt, FaTruck } from "react-icons/fa";

export default function ServiceProcess() {
  const steps = [
    { icon: <FaCamera />, title: "Hızlı İnceleme", desc: "Yerinde ekspertiz ve foto/videolu kayıt." },
    { icon: <FaMoneyCheckAlt />, title: "Adil Teklif", desc: "Piyasa verilerine dayalı şeffaf fiyat." },
    { icon: <FaFileSignature />, title: "Noter Devir", desc: "Sözleşme + fatura ile güvenli işlem." },
    { icon: <FaTruck />, title: "Teslim & Ödeme", desc: "Ücretsiz çekici, anında nakit/EFT." },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">
          Adım Adım Alım Süreci
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="h-11 w-11 rounded-xl bg-cyan-500 text-white flex items-center justify-center text-xl">
                {s.icon}
              </div>
              <h3 className="mt-4 font-semibold text-lg text-slate-900">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

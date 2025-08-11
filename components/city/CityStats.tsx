import { FaMoneyBillWave, FaTruck, FaFileSignature, FaClock } from "react-icons/fa";

export default function CityStats() {
  const items = [
    { icon: <FaClock />, title: "30 dk Teklif", desc: "Şeffaf & adil fiyat" },
    { icon: <FaFileSignature />, title: "Aynı Gün Devir", desc: "Noter + güvenli ödeme" },
    { icon: <FaTruck />, title: "Ücretsiz Çekici", desc: "Yürümeyen araçlar dahil" },
    { icon: <FaMoneyBillWave />, title: "Anında Nakit", desc: "EFT / Havale / Nakit" },
  ];
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="text-2xl mb-3 opacity-80">{it.icon}</div>
            <h3 className="text-lg font-bold">{it.title}</h3>
            <p className="mt-1 text-slate-600">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

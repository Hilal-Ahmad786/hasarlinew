import { FaCheckCircle } from "react-icons/fa";

export default function CityWhyUs() {
  const points = [
    "Şeffaf ekspertiz, gizli masraf yok",
    "Motor arızalı / pert / ağır hasarlı alım",
    "İl içi ücretsiz çekici",
    "Tüm marka & model kabul",
    "Aynı gün resmi devir",
    "Güvenli, kayıtlı ödeme",
  ];
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold">Neden Biz?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <div key={p} className="rounded-2xl border bg-white p-6 shadow-sm flex items-start gap-3">
              <FaCheckCircle className="mt-1 text-emerald-500" />
              <p className="text-slate-700">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

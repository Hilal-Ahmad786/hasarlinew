import Link from "next/link";

export default function ServicesGrid() {
  const cards = [
    { href: "/hizmetler/kazali-arac-alan", icon: "🚗", title: "Kazalı Araç", desc: "Kaza sonrası araçlarınız için değerinde teklif." },
    { href: "/hizmetler/hasarli-arac-alan", icon: "🛠️", title: "Hasarlı Araç", desc: "Mekanik/kaporta hasarlı araçlarda hızlı alım." },
    { href: "/hizmetler/pert-arac-alan", icon: "⚠️", title: "Pert Araç", desc: "Pert kayıtlı araçlarda profesyonel alım." },
    { href: "/hizmetler/motor-arali-arac-alan", icon: "🧰", title: "Motor Arızalı", desc: "Motor arızalı araçlarda ücretsiz ekspertiz." },
  ];
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Hizmetlerimiz</h2>
        <p className="mt-2 text-slate-600 text-center">Şeffaf süreç, hızlı teklif, güvenli devir.</p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg hover:-translate-y-0.5 hover:border-cyan-200"
            >
              <div className="absolute inset-x-0 -top-0.5 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition" />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-2xl">{c.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{c.title}</h3>
              <p className="mt-1 text-slate-600">{c.desc}</p>
              <div className="mt-4 inline-flex items-center text-cyan-700 font-semibold">
                İncele <span className="ml-1 transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

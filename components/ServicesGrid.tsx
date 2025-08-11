// components/home/ServicesGrid.tsx
import Link from "next/link";

export default function ServicesGrid() {
  const cards = [
    { href: "/hizmetler/kazali-arac-alan", title: "Kazalı Araç", desc: "Kaza sonrası araçlarınız için değerinde teklif." },
    { href: "/hizmetler/hasarli-arac-alan", title: "Hasarlı Araç", desc: "Mekanik/kaporta hasarlı araçlarda hızlı alım." },
    { href: "/hizmetler/pert-arac-alan", title: "Pert Araç", desc: "Pert kayıtlı araçlarda profesyonel alım." },
    { href: "/hizmetler/motor-arali-arac-alan", title: "Motor Arızalı", desc: "Motor arızalı araçlarda ücretsiz ekspertiz." },
  ];
  return (
    <section className="section">
      <div className="container">
        <h2 className="mb-8 text-center text-3xl font-bold">Hizmetlerimiz</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {cards.map(c => (
            <Link key={c.href} href={c.href} className="card hover:no-underline">
              <h3 className="mb-2 text-lg font-semibold text-brand-700">{c.title}</h3>
              <p className="text-slate-600">{c.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
